// This file uses server-only features.
'use server';

/**
 * @fileOverview AI-powered product approval flow for admins.
 *
 * This file defines a Genkit flow that helps admins efficiently assess
 * new product submissions based on their title and description. The AI
 * suggests whether to approve or reject the product.
 *
 * @remarks
 *   - approveProduct - The main function to trigger the product approval flow.
 *   - ApproveProductInput - The input type for the approveProduct function, including product title and description.
 *   - ApproveProductOutput - The output type, indicating the AI's recommendation (approve/reject) and reasoning.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


const ApproveProductInputSchema = z.object({
  title: z.string().describe('The title of the product.'),
  description: z.string().describe('A detailed description of the product.'),
});
export type ApproveProductInput = z.infer<typeof ApproveProductInputSchema>;

const ApproveProductOutputSchema = z.object({
  recommendation: z.enum(['approve', 'reject']).describe('The AI recommendation to approve or reject the product.'),
  reasoning: z.string().describe('The AI reasoning behind the recommendation.'),
});
export type ApproveProductOutput = z.infer<typeof ApproveProductOutputSchema>;

export async function approveProduct(input: ApproveProductInput): Promise<ApproveProductOutput> {
  return approveProductFlow(input);
}

const approveProductPrompt = ai.definePrompt({
  name: 'approveProductPrompt',
  input: {schema: ApproveProductInputSchema},
  output: {schema: ApproveProductOutputSchema},
  prompt: `You are an AI assistant helping admins to approve or reject product submissions for an online marketplace.
  Based on the product title and description, provide a recommendation to either approve or reject the product.
  Also, provide a brief reasoning for your recommendation.

  Product Title: {{{title}}}
  Product Description: {{{description}}}

  Your Recommendation:`,
});

const approveProductFlow = ai.defineFlow(
  {
    name: 'approveProductFlow',
    inputSchema: ApproveProductInputSchema,
    outputSchema: ApproveProductOutputSchema,
  },
  async input => {
    const {output} = await approveProductPrompt(input);
    return output!;
  }
);
