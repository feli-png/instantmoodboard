import { Badge } from "@/components/ui/badge";

interface KeywordsDisplayProps {
  keywords: string[];
}

export default function KeywordsDisplay({ keywords }: KeywordsDisplayProps) {
  return (
    <div className="flex flex-wrap gap-3" data-testid="keywords-display">
      {keywords.map((keyword, index) => (
        <Badge
          key={index}
          className="keyword-tag bg-gradient-to-r from-primary to-purple-600 text-primary-foreground px-4 py-2 text-sm font-medium"
          data-testid={`keyword-${keyword.replace(/\s+/g, '-').toLowerCase()}`}
        >
          {keyword}
        </Badge>
      ))}
    </div>
  );
}
