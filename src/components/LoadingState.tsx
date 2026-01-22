import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  onComplete: () => void;
  title?: string;
  description?: string;
}

const LoadingState = ({ onComplete, title, description }: LoadingStateProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 3000; // 3 seconds total
    const interval = 50; // Update every 50ms
    const increment = (100 / duration) * interval;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center gap-6 animate-fade-in w-full max-w-md">
      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>

      {(title || description) && (
        <div className="text-center space-y-2">
          {title && <h2 className="text-2xl font-bold text-foreground">{title}</h2>}
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
      )}

      <div className="w-full space-y-2">
        <Progress value={progress} className="h-3" />
        <p className="text-center text-sm text-muted-foreground">
          {Math.round(progress)}% complete
        </p>
      </div>
    </div>
  );
};

export default LoadingState;
