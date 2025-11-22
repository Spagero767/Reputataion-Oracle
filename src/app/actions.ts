"use server";

import {
  detectAnomalousWalletActivity,
} from "@/ai/flows/detect-anomalous-wallet-activity";
import { z } from "zod";

const schema = z.object({
  transactionHistory: z
    .string()
    .min(10, { message: "Transaction history must be at least 10 characters." }),
  walletAddress: z
    .string()
    .startsWith("0x", { message: "Wallet address must start with 0x." })
    .length(42, { message: "Wallet address must be 42 characters long." }),
});

type State = {
  message: string;
  errors: {
    walletAddress?: string[];
    transactionHistory?: string[];
    _server?: string[];
  } | null;
  data: {
    isAnomalous: boolean;
    anomalyExplanation: string;
  } | null;
};

export async function getAnomalyReport(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = schema.safeParse({
    transactionHistory: formData.get("transactionHistory"),
    walletAddress: formData.get("walletAddress"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid form data.",
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  try {
    const result = await detectAnomalousWalletActivity(validatedFields.data);
    return {
      message: "Success",
      errors: null,
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred.",
      errors: { _server: ["Failed to get anomaly report. Please try again."] },
      data: null,
    };
  }
}
