import { DetectionResult } from '@/hooks/useHandDetection';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';

interface DetectionHistoryProps {
  history: DetectionResult[];
}

const DetectionHistory = ({ history }: DetectionHistoryProps) => {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-secondary">
          <History className="w-5 h-5 text-muted-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Detection History</h3>
          <p className="text-sm text-muted-foreground">Last 20 detections</p>
        </div>
      </div>

      <ScrollArea className="h-[200px]">
        {history.length > 0 ? (
          <div className="space-y-2">
            {[...history].reverse().map((detection, idx) => (
              <div 
                key={`${detection.timestamp}-${idx}`}
                className="flex items-center justify-between p-2 rounded-lg bg-secondary/50 border border-border"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold ${
                    detection.gesture?.type === 'letter' 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-accent/20 text-accent'
                  }`}>
                    {detection.gesture?.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {detection.gesture?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {detection.gesture?.type}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {formatTime(detection.timestamp)}
                  </p>
                  <p className="text-xs text-primary">
                    {Math.round(detection.confidence * 100)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p className="text-sm">No detections yet</p>
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default DetectionHistory;
