import { 
  ISL_ALPHABET, 
  ISL_GREETINGS,
  ISL_RESPONSES,
  ISL_EMOTIONS,
  ISL_ACTIONS,
  ISL_COURTESIES,
  ISL_EXPRESSIONS,
  ISL_QUESTIONS,
  ISL_PRONOUNS,
  ISL_NUMBERS,
  ISL_COMMON_PHRASES,
  ISL_EMERGENCY,
  GestureDefinition 
} from '@/lib/signLanguageData';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const getTypeColor = (type: string) => {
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

const GestureCard = ({ gesture }: { gesture: GestureDefinition }) => (
  <div className="p-3 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors">
    <div className="flex items-center justify-between mb-1">
      <span className="text-lg font-bold text-foreground">{gesture.name}</span>
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(gesture.type)}`}>
        {gesture.type}
      </span>
    </div>
    <p className="text-xs text-muted-foreground">{gesture.description}</p>
    <p className="text-xs text-primary/60 mt-1">{gesture.category}</p>
  </div>
);

// Combine all non-letter gestures
const getAllPhrases = (): GestureDefinition[] => {
  return [
    ...Object.values(ISL_GREETINGS),
    ...Object.values(ISL_RESPONSES),
    ...Object.values(ISL_EMOTIONS),
    ...Object.values(ISL_ACTIONS),
    ...Object.values(ISL_COURTESIES),
    ...Object.values(ISL_EXPRESSIONS),
    ...Object.values(ISL_QUESTIONS),
    ...Object.values(ISL_PRONOUNS),
    ...Object.values(ISL_COMMON_PHRASES),
    ...Object.values(ISL_EMERGENCY),
  ];
};

const GestureReference = () => {
  const phrases = getAllPhrases();
  const numbers = Object.values(ISL_NUMBERS);
  const letters = Object.values(ISL_ALPHABET);

  return (
    <div className="glass-card p-6 animate-fade-in h-full">
      <h3 className="font-semibold text-foreground mb-2">ISL Reference Guide</h3>
      <p className="text-xs text-muted-foreground mb-4">
        {letters.length + phrases.length + numbers.length} gestures available
      </p>
      
      <Tabs defaultValue="phrases" className="h-[calc(100%-3rem)]">
        <TabsList className="w-full mb-4 grid grid-cols-3">
          <TabsTrigger value="phrases" className="text-xs">Words & Phrases</TabsTrigger>
          <TabsTrigger value="letters" className="text-xs">Letters</TabsTrigger>
          <TabsTrigger value="numbers" className="text-xs">Numbers</TabsTrigger>
        </TabsList>
        
        <TabsContent value="phrases" className="h-[calc(100%-4rem)]">
          <ScrollArea className="h-[350px] pr-4">
            <div className="grid grid-cols-1 gap-2">
              {phrases.map((gesture) => (
                <GestureCard key={gesture.name} gesture={gesture} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        
        <TabsContent value="letters" className="h-[calc(100%-4rem)]">
          <ScrollArea className="h-[350px] pr-4">
            <div className="grid grid-cols-2 gap-2">
              {letters.map((gesture) => (
                <GestureCard key={gesture.name} gesture={gesture} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="numbers" className="h-[calc(100%-4rem)]">
          <ScrollArea className="h-[350px] pr-4">
            <div className="grid grid-cols-2 gap-2">
              {numbers.map((gesture) => (
                <GestureCard key={gesture.name} gesture={gesture} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GestureReference;
