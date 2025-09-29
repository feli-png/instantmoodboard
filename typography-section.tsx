import { Badge } from "@/components/ui/badge";

interface TypographyOption {
  name: string;
  category: string;
  description: string;
}

interface TypographySectionProps {
  typography: {
    primary: TypographyOption;
    secondary: TypographyOption;
  };
}

export default function TypographySection({ typography }: TypographySectionProps) {
  return (
    <div className="space-y-6" data-testid="typography-section">
      <div className="p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium">Primary Font</h4>
          <Badge variant="secondary" className="text-xs">
            {typography.primary.category}
          </Badge>
        </div>
        <p 
          className="text-2xl mb-1 font-serif"
          data-testid="text-primary-font"
        >
          {typography.primary.name}
        </p>
        <p className="text-sm text-muted-foreground">
          {typography.primary.description}
        </p>
      </div>
      
      <div className="p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium">Secondary Font</h4>
          <Badge variant="secondary" className="text-xs">
            {typography.secondary.category}
          </Badge>
        </div>
        <p 
          className="text-xl mb-1 font-sans"
          data-testid="text-secondary-font"
        >
          {typography.secondary.name}
        </p>
        <p className="text-sm text-muted-foreground">
          {typography.secondary.description}
        </p>
      </div>
    </div>
  );
}
