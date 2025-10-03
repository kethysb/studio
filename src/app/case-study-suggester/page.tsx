'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { categorizeCaseStudy } from '@/ai/flows/categorize-case-study';
import { Loader2, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function CaseStudySuggesterPage() {
  const [content, setContent] = useState('');
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestCategories = async () => {
    if (!content) {
      toast({
        variant: "destructive",
        title: "Content is empty",
        description: "Please paste your case study content before suggesting categories.",
      });
      return;
    }
    setIsLoading(true);
    setSuggestedCategories([]);
    try {
      const result = await categorizeCaseStudy({ content });
      setSuggestedCategories(result.categories);
    } catch (error) {
      console.error('Error categorizing case study:', error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "There was an issue getting suggestions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 />
            AI-Powered Case Study Suggester
          </CardTitle>
          <CardDescription>
            Paste your case study content below. Our AI will analyze it and suggest relevant marketing categories to help you classify your work.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-4">
            <Textarea
              placeholder="Paste your case study content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[200px]"
              disabled={isLoading}
            />
            {suggestedCategories.length > 0 && (
                <div className="space-y-2">
                    <h4 className="font-medium">Suggested Categories:</h4>
                    <div className="flex flex-wrap gap-2">
                        {suggestedCategories.map((category) => (
                            <Badge key={category} variant="secondary">{category}</Badge>
                        ))}
                    </div>
                </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSuggestCategories} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Suggesting...
              </>
            ) : (
              'Suggest Categories'
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

    