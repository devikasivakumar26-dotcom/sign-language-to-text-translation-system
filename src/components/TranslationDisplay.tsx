import { Trash2, Copy, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface TranslationDisplayProps {
  text: string;
  onClear: () => void;
}

const TranslationDisplay = ({ text, onClear }: TranslationDisplayProps) => {
  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    }
  };

  const handleSpeak = () => {
    if (text && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
      toast.success('Speaking...');
    }
  };

  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Translation Output</h3>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSpeak}
            disabled={!text}
            title="Speak text"
          >
            <Volume2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            disabled={!text}
            title="Copy text"
          >
            <Copy className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClear}
            disabled={!text}
            title="Clear text"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="min-h-[120px] p-4 rounded-xl bg-secondary/50 border border-border font-mono text-lg">
        {text ? (
          <p className="text-foreground break-words leading-relaxed">{text}</p>
        ) : (
          <p className="text-muted-foreground italic">
            Translated text will appear here...
          </p>
        )}
      </div>

      <div className="mt-3 flex justify-between text-xs text-muted-foreground">
        <span>{text.length} characters</span>
        <span>{text.split(/\s+/).filter(Boolean).length} words</span>
      </div>
    </div>
  );
};

export default TranslationDisplay;
