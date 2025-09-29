import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Shuffle, Dice1, Download, Share, Palette, HelpCircle, UserCircle } from "lucide-react";
import MoodboardDisplay from "@/components/moodboard-display";
import type { Moodboard } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const [vibeInput, setVibeInput] = useState("");
  const [currentMoodboard, setCurrentMoodboard] = useState<Moodboard | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Check for shared moodboard in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const moodboardId = urlParams.get('moodboard');
    if (moodboardId) {
      // Fetch shared moodboard
      fetch(`/api/moodboards/${moodboardId}`)
        .then(res => res.json())
        .then(data => {
          if (data.moodboard) {
            setCurrentMoodboard(data.moodboard);
            setVibeInput(data.moodboard.vibeInput);
          }
        })
        .catch(error => {
          console.error('Error loading shared moodboard:', error);
          toast({
            title: "Error",
            description: "Failed to load shared moodboard",
            variant: "destructive",
          });
        });
    }
  }, [toast]);

  const generateMoodboard = useMutation({
    mutationFn: async (vibe: string) => {
      const response = await apiRequest("POST", "/api/moodboards/generate", { vibeInput: vibe });
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentMoodboard(data.moodboard);
      setIsLoading(false);
      toast({
        title: "Success!",
        description: "Your moodboard has been generated",
      });
    },
    onError: (error) => {
      setIsLoading(false);
      toast({
        title: "Error",
        description: "Failed to generate moodboard. Please try again.",
        variant: "destructive",
      });
    },
  });

  const shuffleMoodboard = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("POST", `/api/moodboards/${id}/shuffle`);
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentMoodboard(data.moodboard);
      toast({
        title: "Shuffled!",
        description: "New colors and images generated",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to shuffle moodboard",
        variant: "destructive",
      });
    },
  });

  const generateRandomVibe = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/moodboards/random");
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentMoodboard(data.moodboard);
      setVibeInput(data.moodboard.vibeInput);
      toast({
        title: "Random vibe generated!",
        description: `New theme: ${data.moodboard.vibeInput}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate random vibe",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!vibeInput.trim()) {
      toast({
        title: "Input required",
        description: "Please describe your vibe first",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    generateMoodboard.mutate(vibeInput);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setVibeInput(suggestion);
  };

  const handleShuffle = () => {
    if (currentMoodboard) {
      shuffleMoodboard.mutate(currentMoodboard.id);
    }
  };

  const handleRandomVibe = () => {
    generateRandomVibe.mutate();
  };

  const handleSaveAsPNG = () => {
    // TODO: Implement HTML2Canvas for PNG export
    toast({
      title: "Coming soon",
      description: "PNG export functionality will be available soon",
    });
  };

  const handleShare = async () => {
    if (currentMoodboard?.shareUrl) {
      try {
        await navigator.clipboard.writeText(currentMoodboard.shareUrl);
        toast({
          title: "Link copied!",
          description: "Share link has been copied to clipboard",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to copy share link",
          variant: "destructive",
        });
      }
    }
  };

  const suggestions = [
    "vintage parisian cafe",
    "futuristic neon cityscape", 
    "minimalist scandinavian home"
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Palette className="text-primary-foreground h-4 w-4" />
              </div>
              <h1 className="text-xl font-semibold">Moodboard Generator</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" data-testid="button-help">
                <HelpCircle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" data-testid="button-profile">
                <UserCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Create Your Perfect Moodboard</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Describe your vision and watch as we generate a comprehensive moodboard with colors, images, and typography that captures your aesthetic.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <label htmlFor="vibe-input" className="block text-sm font-medium text-foreground mb-3">
                  Describe your vibe
                </label>
                <div className="relative">
                  <Input
                    id="vibe-input"
                    type="text"
                    placeholder="e.g., 'dreamy underwater city' or 'cozy autumnal cabin'"
                    value={vibeInput}
                    onChange={(e) => setVibeInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                    className="pr-24 py-4 text-lg"
                    data-testid="input-vibe"
                  />
                  <Button
                    onClick={handleGenerate}
                    disabled={isLoading || !vibeInput.trim()}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    data-testid="button-generate"
                  >
                    {isLoading ? "Generating..." : "Generate"}
                  </Button>
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="text-xs text-muted-foreground">Try:</span>
                  {suggestions.map((suggestion) => (
                    <Button
                      key={suggestion}
                      variant="link"
                      size="sm"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs p-0 h-auto"
                      data-testid={`button-suggestion-${suggestion.replace(/\s+/g, '-')}`}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Generated Moodboard or Loading */}
        {isLoading ? (
          <div className="space-y-8">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Generating your moodboard...</span>
              </div>
            </div>
            
            {/* Loading skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-6">
                  <div className="h-6 w-32 bg-muted animate-pulse rounded mb-4" />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="h-20 bg-muted animate-pulse rounded-lg" />
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="h-6 w-32 bg-muted animate-pulse rounded mb-4" />
                  <div className="space-y-4">
                    <div className="h-16 bg-muted animate-pulse rounded-lg" />
                    <div className="h-16 bg-muted animate-pulse rounded-lg" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : currentMoodboard ? (
          <div className="space-y-8">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                variant="secondary"
                onClick={handleShuffle}
                disabled={shuffleMoodboard.isPending}
                data-testid="button-shuffle"
              >
                <Shuffle className="w-4 h-4 mr-2" />
                {shuffleMoodboard.isPending ? "Shuffling..." : "Shuffle"}
              </Button>
              <Button
                variant="secondary"
                onClick={handleRandomVibe}
                disabled={generateRandomVibe.isPending}
                data-testid="button-random"
              >
                <Dice1 className="w-4 h-4 mr-2" />
                {generateRandomVibe.isPending ? "Generating..." : "Random Vibe"}
              </Button>
              <Button
                variant="outline"
                onClick={handleSaveAsPNG}
                data-testid="button-save"
              >
                <Download className="w-4 h-4 mr-2" />
                Save as PNG
              </Button>
              <Button
                onClick={handleShare}
                data-testid="button-share"
              >
                <Share className="w-4 h-4 mr-2" />
                Share Link
              </Button>
            </div>

            {/* Moodboard Display */}
            <MoodboardDisplay moodboard={currentMoodboard} />

            {/* Share Information */}
            {currentMoodboard.shareUrl && (
              <Card className="bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Share Your Moodboard</h3>
                      <p className="text-muted-foreground">This moodboard is ready to share with your team or save for later inspiration.</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Shareable URL:</p>
                        <p className="text-sm font-mono bg-card px-3 py-1 rounded border max-w-xs truncate">
                          {currentMoodboard.shareUrl}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={handleShare}
                        data-testid="button-copy-url"
                      >
                        Copy
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Enter a vibe description above to generate your first moodboard
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Moodboard Generator. Powered by Unsplash API and Google Fonts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
