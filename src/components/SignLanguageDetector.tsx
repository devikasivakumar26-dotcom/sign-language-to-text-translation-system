import { Play, Square, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useHandDetection } from '@/hooks/useHandDetection';
import CameraView from '@/components/CameraView';
import DetectionStatus from '@/components/DetectionStatus';
import TranslationDisplay from '@/components/TranslationDisplay';
import GestureReference from '@/components/GestureReference';
import DetectionHistory from '@/components/DetectionHistory';

const SignLanguageDetector = () => {
  const {
    videoRef,
    canvasRef,
    state,
    startDetection,
    stopDetection,
    clearTranslation,
  } = useHandDetection();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-xl">🤟</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SignSpeak</h1>
                <p className="text-xs text-muted-foreground">Indian Sign Language Translator</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {state.isDetecting ? (
                <Button 
                  variant="danger" 
                  size="lg"
                  onClick={stopDetection}
                  className="gap-2"
                >
                  <Square className="w-4 h-4 fill-current" />
                  Stop Detection
                </Button>
              ) : (
                <Button 
                  variant="glow" 
                  size="lg"
                  onClick={startDetection}
                  disabled={state.isLoading}
                  className="gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {state.isLoading ? 'Starting...' : 'Start Detection'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Error Display */}
        {state.error && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/20 border border-destructive/50 text-destructive animate-fade-in">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5" />
              <p>{state.error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Camera & Translation */}
          <div className="lg:col-span-2 space-y-6">
            {/* Camera View */}
            <CameraView
              videoRef={videoRef}
              canvasRef={canvasRef}
              isDetecting={state.isDetecting}
              isLoading={state.isLoading}
            />

            {/* Translation Output */}
            <TranslationDisplay
              text={state.translatedText}
              onClear={clearTranslation}
            />
          </div>

          {/* Right Column - Status & Reference */}
          <div className="space-y-6">
            {/* Detection Status */}
            <DetectionStatus
              isDetecting={state.isDetecting}
              isLoading={state.isLoading}
              currentGesture={state.currentDetection?.gesture?.name || null}
              gestureType={state.currentDetection?.gesture?.type || null}
              confidence={state.currentDetection?.confidence || 0}
            />

            {/* Detection History */}
            <DetectionHistory history={state.detectionHistory} />

            {/* Gesture Reference */}
            <GestureReference />
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 glass-card p-6 animate-slide-up">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            How to Use
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                <span className="text-xl">1️⃣</span>
              </div>
              <h4 className="font-medium text-foreground mb-1">Start Detection</h4>
              <p className="text-sm text-muted-foreground">
                Click the "Start Detection" button to enable your camera and begin real-time detection.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mb-3">
                <span className="text-xl">2️⃣</span>
              </div>
              <h4 className="font-medium text-foreground mb-1">Show Signs</h4>
              <p className="text-sm text-muted-foreground">
                Hold your hand clearly in front of the camera. Make ISL letters or phrases.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="w-10 h-10 rounded-lg bg-glow-warning/20 flex items-center justify-center mb-3">
                <span className="text-xl">3️⃣</span>
              </div>
              <h4 className="font-medium text-foreground mb-1">See Translation</h4>
              <p className="text-sm text-muted-foreground">
                Watch as your signs are detected and translated to text in real-time.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            SignSpeak - Indian Sign Language Detection • Built with MediaPipe & React
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SignLanguageDetector;
