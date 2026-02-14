import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEvasiveNo } from './hooks/useEvasiveNo';

export default function App() {
  const [answered, setAnswered] = useState(false);
  const { position, handlePointerEnter, handlePointerDown, buttonRef } = useEvasiveNo();

  const handleYesClick = () => {
    setAnswered(true);
  };

  if (answered) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white px-4 py-8">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <Heart className="w-20 h-20 mx-auto text-romantic-primary fill-romantic-primary animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold text-romantic-dark tracking-tight">
              Good choice
            </h1>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img 
              src="/assets/generated/good-choice-meme.dim_1200x1200.png" 
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center justify-center gap-2 text-romantic-muted pt-4">
            <Heart className="w-4 h-4 fill-romantic-primary text-romantic-primary" />
            <Heart className="w-5 h-5 fill-romantic-primary text-romantic-primary" />
            <Heart className="w-4 h-4 fill-romantic-primary text-romantic-primary" />
          </div>
        </div>

        <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-romantic-muted/70 px-4">
          <p>
            © {new Date().getFullYear()} · Built with{' '}
            <Heart className="inline w-3 h-3 fill-romantic-primary text-romantic-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-dark transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white px-4 py-8 overflow-hidden">
      <div className="max-w-2xl w-full text-center space-y-12 animate-in fade-in duration-500">
        <div className="space-y-6">
          <Heart className="w-24 h-24 mx-auto text-romantic-primary fill-romantic-primary animate-pulse" />
          
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-dark tracking-tight leading-tight">
            Will you be my Valentine?
          </h1>
          
          <div className="flex items-center justify-center gap-2 text-romantic-muted">
            <Heart className="w-4 h-4 fill-romantic-accent text-romantic-accent" />
            <Heart className="w-5 h-5 fill-romantic-accent text-romantic-accent" />
            <Heart className="w-6 h-6 fill-romantic-accent text-romantic-accent" />
            <Heart className="w-5 h-5 fill-romantic-accent text-romantic-accent" />
            <Heart className="w-4 h-4 fill-romantic-accent text-romantic-accent" />
          </div>
        </div>

        <div className="relative h-32 flex items-center justify-center gap-6">
          <Button
            onClick={handleYesClick}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-dark text-white font-bold text-xl px-12 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 z-10"
          >
            Yes
          </Button>

          <Button
            ref={buttonRef}
            onPointerEnter={handlePointerEnter}
            onPointerDown={handlePointerDown}
            variant="outline"
            size="lg"
            className="absolute bg-white hover:bg-romantic-lighter text-romantic-muted border-2 border-romantic-muted/30 font-bold text-xl px-12 py-8 rounded-full shadow-lg transition-all duration-200"
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            No
          </Button>
        </div>

        <p className="text-romantic-muted text-lg italic">
          Choose wisely... 💖
        </p>
      </div>

      <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-romantic-muted/70 px-4">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-3 h-3 fill-romantic-primary text-romantic-primary" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-primary hover:text-romantic-dark transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
