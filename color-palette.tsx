import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ColorSwatchProps {
  hex: string;
  name: string;
}

interface ColorPaletteProps {
  colors: ColorSwatchProps[];
}

function ColorSwatch({ hex, name }: ColorSwatchProps) {
  const { toast } = useToast();

  const handleCopyColor = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      toast({
        title: "Color copied!",
        description: `${hex} has been copied to clipboard`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy color code",
        variant: "destructive",
      });
    }
  };

  return (
    <div 
      className="color-swatch group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg"
      onClick={handleCopyColor}
      data-testid={`color-swatch-${hex.slice(1)}`}
    >
      <div 
        className="w-full h-20 rounded-lg shadow-md"
        style={{ backgroundColor: hex }}
      />
      <div className="mt-2 text-center">
        <p className="text-sm font-medium" data-testid={`color-hex-${hex.slice(1)}`}>
          {hex}
        </p>
        <p className="text-xs text-muted-foreground">{name}</p>
      </div>
    </div>
  );
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4" data-testid="color-palette">
      {colors.map((color, index) => (
        <ColorSwatch
          key={index}
          hex={color.hex}
          name={color.name}
        />
      ))}
    </div>
  );
}
