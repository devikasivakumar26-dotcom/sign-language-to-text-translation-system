import { Hand } from 'lucide-react';

type GestureType = 'letter' | 'word' | 'phrase' | 'action' | 'emotion' | 'number';

interface DetectionStatusProps {
  isDetecting: boolean;
  isLoading: boolean;
  currentGesture: string | null;
  gestureType: GestureType | null;
  confidence: number;
}

const getTypeColor = (type: GestureType) => {
  switch (type) {
    case 'letter': return 'bg-primary/20 text-primary';
    case 'word': return 'bg-accent/20 text-accent';
    case 'phrase': return 'bg-glow-warning/20 text-glow-warning';
    case 'action': return 'bg-glow-success/20 text-glow-success';
    case 'emotion': return 'bg-pink-500/20 text-pink-400';
    case 'number': return 'bg-blue-500/20 text-blue-400';
    default: return 'bg-secondary text-muted-foreground';
  }
};

const DetectionStatus = ({ 
  isDetecting, 
  isLoading, 
  currentGesture, 
  gestureType,
  confidence 
}: DetectionStatusProps) => {
  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${isDetecting ? 'bg-primary/20' : 'bg-secondary'}`}>
          <Hand className={`w-5 h-5 ${isDetecting ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Detection Status</h3>
          <p className="text-sm text-muted-foreground">
            {isLoading ? 'Initializing...' : isDetecting ? 'Active' : 'Inactive'}
          </p>
        </div>
        <div className={`ml-auto w-3 h-3 rounded-full ${
          isLoading ? 'bg-glow-warning animate-pulse' : 
          isDetecting ? 'bg-primary pulse-ring' : 'bg-muted-foreground'
        }`} />
      </div>

      {isDetecting && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-secondary/50 border border-border">
            <div className="text-center">
              {currentGesture ? (
                <>
                  <div className="text-5xl font-bold gradient-text mb-2">
                    {currentGesture}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      gestureType ? getTypeColor(gestureType) : 'bg-secondary text-muted-foreground'
                    }`}>
                      {gestureType?.toUpperCase()}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(confidence * 100)}% confidence
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-muted-foreground">
                  <p className="text-lg">Waiting for gesture...</p>
                  <p className="text-sm mt-1">Show your hand to the camera</p>
                </div>
              )}
            </div>
          </div>

          {/* Confidence Bar */}
          {currentGesture && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Confidence</span>
                <span>{Math.round(confidence * 100)}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                  style={{ width: `${confidence * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DetectionStatus;
