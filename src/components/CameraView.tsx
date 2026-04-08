import { useRef, useEffect } from 'react';
import { Camera, CameraOff } from 'lucide-react';

interface CameraViewProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isDetecting: boolean;
  isLoading: boolean;
}

const CameraView = ({ videoRef, canvasRef, isDetecting, isLoading }: CameraViewProps) => {
  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-secondary animate-scale-in">
      {/* Detection Ring Animation */}
      {isDetecting && (
        <div className="absolute inset-0 p-1 z-10 pointer-events-none">
          <div className="relative w-full h-full rounded-xl overflow-hidden">
            <div 
              className="absolute inset-[-50%] animate-detection-spin"
              style={{
                background: 'conic-gradient(from 0deg, hsl(158, 64%, 52%), hsl(280, 70%, 60%), hsl(158, 64%, 52%))',
                opacity: 0.5,
              }}
            />
          </div>
        </div>
      )}

      {/* Video Element (hidden, used for MediaPipe input) */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-0"
        playsInline
        muted
      />

      {/* Canvas for drawing landmarks */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full object-cover ${isDetecting ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Placeholder when not detecting */}
      {!isDetecting && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-secondary to-background">
          {isLoading ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Initializing camera...</p>
              <p className="text-sm text-muted-foreground/60 mt-2">Loading MediaPipe models</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary/80 flex items-center justify-center mx-auto mb-4 border border-border">
                <CameraOff className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">Camera is off</p>
              <p className="text-sm text-muted-foreground/60 mt-2">
                Click "Start Detection" to begin
              </p>
            </div>
          )}
        </div>
      )}

      {/* Recording indicator */}
      {isDetecting && (
        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
          <span className="text-xs font-medium text-foreground">LIVE</span>
        </div>
      )}
    </div>
  );
};

export default CameraView;
