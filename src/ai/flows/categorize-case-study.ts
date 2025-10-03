'use server';

/**
 * @fileOverview A GenAI-powered tool that suggests categories for case studies based on their content.
 *
 * - categorizeCaseStudy - A function that handles the case study categorization process.
 * - CategorizeCaseStudyInput - The input type for the categorizeCaseStudy function.
 * - CategorizeCaseStudyOutput - The return type for the categorizeCaseStudy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeCaseStudyInputSchema = z.object({
  content: z.string().describe('The content of the case study.'),
});
export type CategorizeCaseStudyInput = z.infer<typeof CategorizeCaseStudyInputSchema>;

const CategorizeCaseStudyOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe("Suggested categories for the case study (e.g., 'SEO', 'Content Marketing', 'Social Media')."),
});
export type CategorizeCaseStudyOutput = z.infer<typeof CategorizeCaseStudyOutputSchema>;

export async function categorizeCaseStudy(input: CategorizeCaseStudyInput): Promise<CategorizeCaseStudyOutput> {
  return categorizeCaseStudyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeCaseStudyPrompt',
  input: {schema: CategorizeCaseStudyInputSchema},
  output: {schema: CategorizeCaseStudyOutputSchema},
  prompt: `You are an expert marketing analyst. Based on the content of the case study provided, suggest relevant categories to classify it. 

Content: {{{content}}}

Provide a list of categories that best describe the case study. Consider categories like SEO, Content Marketing, Social Media, Email Marketing, Paid Advertising, etc. The categories should be comma separated.

Categories:`, // Output directly as comma separated values
});

const categorizeCaseStudyFlow = ai.defineFlow(
  {
    name: 'categorizeCaseStudyFlow',
    inputSchema: CategorizeCaseStudyInputSchema,
    outputSchema: CategorizeCaseStudyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
