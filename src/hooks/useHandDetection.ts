import { useCallback, useRef, useState, useEffect } from 'react';
import { Hands, Results } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { ALL_GESTURES, GestureDefinition, getSortedGestures } from '@/lib/signLanguageData';

export interface DetectionResult {
  gesture: GestureDefinition | null;
  confidence: number;
  landmarks: any[];
  timestamp: number;
}

export interface HandDetectionState {
  isDetecting: boolean;
  isLoading: boolean;
  error: string | null;
  currentDetection: DetectionResult | null;
  detectionHistory: DetectionResult[];
  translatedText: string;
}

// Pre-sorted gestures for faster matching
const SORTED_GESTURES = getSortedGestures();

export const useHandDetection = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handsRef = useRef<Hands | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  const lastDetectionRef = useRef<string>('');
  const detectionCountRef = useRef<number>(0);
  const stableDetectionRef = useRef<string>('');
  const frameCountRef = useRef<number>(0);
  
  const [state, setState] = useState<HandDetectionState>({
    isDetecting: false,
    isLoading: false,
    error: null,
    currentDetection: null,
    detectionHistory: [],
    translatedText: '',
  });

  const analyzeFingerState = (landmarks: any[]) => {
    if (!landmarks || landmarks.length < 21) return null;
    
    // Finger tip and base indices for MediaPipe hand model
    const fingerTips = [4, 8, 12, 16, 20]; // Thumb, Index, Middle, Ring, Pinky tips
    const fingerBases = [2, 5, 9, 13, 17]; // Corresponding bases (MCP joints)
    const fingerMids = [3, 6, 10, 14, 18]; // PIP joints
    const fingerDips = [3, 7, 11, 15, 19]; // DIP joints
    
    const getFingerState = (tipIdx: number, baseIdx: number, midIdx: number, dipIdx: number, isThumb: boolean): 'extended' | 'folded' | 'half' => {
      const tip = landmarks[tipIdx];
      const base = landmarks[baseIdx];
      const mid = landmarks[midIdx];
      const dip = landmarks[dipIdx];
      const wrist = landmarks[0];
      
      if (isThumb) {
        // Thumb detection: check horizontal distance from palm
        const palmCenter = landmarks[9]; // Middle finger MCP
        const thumbExtension = Math.abs(tip.x - palmCenter.x);
        const thumbHeight = tip.y - base.y;
        
        if (thumbExtension > 0.08) return 'extended';
        if (thumbExtension < 0.04) return 'folded';
        return 'half';
      }
      
      // For other fingers: compare tip position relative to MCP and PIP
      const tipToMcp = base.y - tip.y; // Positive means tip is above base
      const tipToPip = mid.y - tip.y;
      const curl = dip.y - tip.y; // How much the fingertip curls
      
      // Check if finger is pointing up (extended)
      if (tipToMcp > 0.06 && tipToPip > 0.03) return 'extended';
      
      // Check if finger is curled (folded)
      if (tipToMcp < 0.02 || curl < -0.02) return 'folded';
      
      return 'half';
    };
    
    return {
      thumb: getFingerState(fingerTips[0], fingerBases[0], fingerMids[0], fingerDips[0], true),
      index: getFingerState(fingerTips[1], fingerBases[1], fingerMids[1], fingerDips[1], false),
      middle: getFingerState(fingerTips[2], fingerBases[2], fingerMids[2], fingerDips[2], false),
      ring: getFingerState(fingerTips[3], fingerBases[3], fingerMids[3], fingerDips[3], false),
      pinky: getFingerState(fingerTips[4], fingerBases[4], fingerMids[4], fingerDips[4], false),
    };
  };

  const matchGesture = (fingerState: ReturnType<typeof analyzeFingerState>) => {
    if (!fingerState) return null;
    
    let bestMatch: { gesture: GestureDefinition; score: number; priority: number } | null = null;
    
    // Use pre-sorted gestures (higher priority first)
    for (const [key, gesture] of SORTED_GESTURES) {
      let score = 0;
      const pattern = gesture.fingerPattern;
      const priority = gesture.priority || 0;
      
      // Compare each finger state
      const fingers = ['thumb', 'index', 'middle', 'ring', 'pinky'] as const;
      
      for (const finger of fingers) {
        const detected = fingerState[finger];
        const expected = pattern[finger];
        
        if (detected === expected) {
          score += 2;
        } else if (
          (detected === 'half' && (expected === 'extended' || expected === 'folded')) ||
          ((detected === 'extended' || detected === 'folded') && expected === 'half')
        ) {
          score += 1;
        }
      }
      
      // Weighted score includes priority
      const weightedScore = score + (priority * 0.1);
      
      // Require minimum match score of 7 (out of 10)
      if (score >= 7) {
        if (!bestMatch || weightedScore > (bestMatch.score + bestMatch.priority * 0.1)) {
          bestMatch = { gesture, score, priority };
        }
      }
    }
    
    return bestMatch ? { gesture: bestMatch.gesture, score: bestMatch.score } : null;
  };

  const drawHandLandmarks = useCallback((results: Results) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      for (const landmarks of results.multiHandLandmarks) {
        // Draw connections
        const connections = [
          [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
          [0, 5], [5, 6], [6, 7], [7, 8], // Index
          [0, 9], [9, 10], [10, 11], [11, 12], // Middle
          [0, 13], [13, 14], [14, 15], [15, 16], // Ring
          [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
          [5, 9], [9, 13], [13, 17] // Palm
        ];

        ctx.strokeStyle = 'hsl(158, 64%, 52%)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        for (const [start, end] of connections) {
          const startPoint = landmarks[start];
          const endPoint = landmarks[end];
          
          ctx.beginPath();
          ctx.moveTo(startPoint.x * canvas.width, startPoint.y * canvas.height);
          ctx.lineTo(endPoint.x * canvas.width, endPoint.y * canvas.height);
          ctx.stroke();
        }

        // Draw landmarks
        for (let i = 0; i < landmarks.length; i++) {
          const landmark = landmarks[i];
          const x = landmark.x * canvas.width;
          const y = landmark.y * canvas.height;

          // Outer glow
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, 2 * Math.PI);
          ctx.fillStyle = 'hsla(280, 70%, 60%, 0.3)';
          ctx.fill();

          // Inner point
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, 2 * Math.PI);
          ctx.fillStyle = i % 4 === 0 ? 'hsl(280, 70%, 60%)' : 'hsl(158, 64%, 52%)';
          ctx.fill();
        }

        // Analyze and match gesture
        const fingerState = analyzeFingerState(landmarks);
        const match = matchGesture(fingerState);

        if (match) {
          const gestureName = match.gesture.name;
          
          // Require stable detection (same gesture for 3 frames)
          if (gestureName === lastDetectionRef.current) {
            detectionCountRef.current++;
          } else {
            detectionCountRef.current = 1;
            lastDetectionRef.current = gestureName;
          }

          if (detectionCountRef.current >= 3 && gestureName !== stableDetectionRef.current) {
            stableDetectionRef.current = gestureName;
            
            const detection: DetectionResult = {
              gesture: match.gesture,
              confidence: match.score / 10,
              landmarks: Array.from(landmarks),
              timestamp: Date.now(),
            };

            setState(prev => ({
              ...prev,
              currentDetection: detection,
              detectionHistory: [...prev.detectionHistory.slice(-19), detection],
              translatedText: prev.translatedText + (match.gesture.type === 'letter' ? gestureName : ` ${gestureName} `),
            }));
          }
        }
      }
    } else {
      // Reset when no hand detected
      detectionCountRef.current = 0;
      lastDetectionRef.current = '';
    }

    ctx.restore();
  }, []);

  const startDetection = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Initialize MediaPipe Hands
      const hands = new Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });

      hands.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5,
      });

      hands.onResults(drawHandLandmarks);
      handsRef.current = hands;

      // Get video stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: 'user' },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        // Start camera processing
        const camera = new Camera(videoRef.current, {
          onFrame: async () => {
            if (handsRef.current && videoRef.current) {
              await handsRef.current.send({ image: videoRef.current });
            }
          },
          width: 1280,
          height: 720,
        });

        await camera.start();
        cameraRef.current = camera;

        setState(prev => ({ ...prev, isDetecting: true, isLoading: false }));
      }
    } catch (error) {
      console.error('Detection error:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to start detection',
      }));
    }
  }, [drawHandLandmarks]);

  const stopDetection = useCallback(() => {
    if (cameraRef.current) {
      cameraRef.current.stop();
      cameraRef.current = null;
    }

    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    if (handsRef.current) {
      handsRef.current.close();
      handsRef.current = null;
    }

    // Reset detection state
    detectionCountRef.current = 0;
    lastDetectionRef.current = '';
    stableDetectionRef.current = '';

    setState(prev => ({
      ...prev,
      isDetecting: false,
      currentDetection: null,
    }));
  }, []);

  const clearTranslation = useCallback(() => {
    setState(prev => ({
      ...prev,
      translatedText: '',
      detectionHistory: [],
    }));
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, [stopDetection]);

  return {
    videoRef,
    canvasRef,
    state,
    startDetection,
    stopDetection,
    clearTranslation,
  };
};
