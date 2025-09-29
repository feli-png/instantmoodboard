import { Card, CardContent } from "@/components/ui/card";
import { Tags, Palette, Type, Images } from "lucide-react";
import KeywordsDisplay from "./keywords-display";
import ColorPalette from "./color-palette";
import TypographySection from "./typography-section";
import ImageGallery from "./image-gallery";
import type { Moodboard } from "@shared/schema";

interface MoodboardDisplayProps {
  moodboard: Moodboard;
}

export default function MoodboardDisplay({ moodboard }: MoodboardDisplayProps) {
  return (
    <div className="space-y-8" data-testid="moodboard-display">
      {/* Keywords Section */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Tags className="text-primary mr-2 h-5 w-5" />
            Generated Keywords
          </h3>
          <KeywordsDisplay keywords={moodboard.keywords} />
        </CardContent>
      </Card>

      {/* Main Moodboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Color Palette */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Palette className="text-primary mr-2 h-5 w-5" />
              Color Palette
            </h3>
            <ColorPalette colors={moodboard.colorPalette} />
          </CardContent>
        </Card>

        {/* Typography */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Type className="text-primary mr-2 h-5 w-5" />
              Typography
            </h3>
            <TypographySection typography={moodboard.typography} />
          </CardContent>
        </Card>
      </div>

      {/* Images Gallery */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Images className="text-primary mr-2 h-5 w-5" />
            Inspiration Images
          </h3>
          <ImageGallery images={moodboard.images} />
        </CardContent>
      </Card>
    </div>
  );
}
