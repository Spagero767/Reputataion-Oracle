'use server';
/**
 * @fileOverview An AI agent that detects anomalous wallet activity that might indicate bot behavior.
 *
 * - detectAnomalousWalletActivity - A function that handles the detection of anomalous wallet activity.
 * - DetectAnomalousWalletActivityInput - The input type for the detectAnomalousWalletActivity function.
 * - DetectAnomalousWalletActivityOutput - The return type for the detectAnomalousWalletActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAnomalousWalletActivityInputSchema = z.object({
  walletAddress: z.string().describe('The wallet address to analyze.'),
  transactionHistory: z.string().describe('The transaction history of the wallet.'),
});
export type DetectAnomalousWalletActivityInput = z.infer<typeof DetectAnomalousWalletActivityInputSchema>;

const DetectAnomalousWalletActivityOutputSchema = z.object({
  isAnomalous: z.boolean().describe('Whether or not the wallet activity is anomalous.'),
  anomalyExplanation: z.string().describe('The explanation of why the wallet activity is considered anomalous.'),
});
export type DetectAnomalousWalletActivityOutput = z.infer<typeof DetectAnomalousWalletActivityOutputSchema>;

export async function detectAnomalousWalletActivity(input: DetectAnomalousWalletActivityInput): Promise<DetectAnomalousWalletActivityOutput> {
  return detectAnomalousWalletActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAnomalousWalletActivityPrompt',
  input: {schema: DetectAnomalousWalletActivityInputSchema},
  output: {schema: DetectAnomalousWalletActivityOutputSchema},
  prompt: `You are an AI expert in detecting anomalous wallet activity that might indicate bot behavior.

You will analyze the wallet transaction history and determine if the activity is anomalous.

Wallet Address: {{{walletAddress}}}
Transaction History: {{{transactionHistory}}}

Based on the wallet address and transaction history, determine if the wallet activity is anomalous and provide an explanation.

Output in JSON format:
{
  "isAnomalous": true or false,
  "anomalyExplanation": "explanation"
}`,
});

const detectAnomalousWalletActivityFlow = ai.defineFlow(
  {
    name: 'detectAnomalousWalletActivityFlow',
    inputSchema: DetectAnomalousWalletActivityInputSchema,
    outputSchema: DetectAnomalousWalletActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
