"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { AlertCircle, Bot, Loader2, Terminal, TriangleAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getAnomalyReport } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState = {
  message: "",
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Analyze Activity
    </Button>
  );
}

export function AnomalyDetection() {
  const [state, formAction] = useFormState(getAnomalyReport, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === "An error occurred.") {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: state.errors?._server?.[0] || "Something went wrong.",
      });
    }
  }, [state, toast]);

  const defaultWalletAddress = "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b";
  const defaultTransactionHistory = `
- Sent 0.5 ETH to 0x...
- Received 1000 TOKEN from 0x...
- Swapped 0.1 ETH for 200 TOKEN on DEX
- Sent 0.001 ETH to 50 different new wallets in 1 minute
- Received 0.0001 ETH from 100 different wallets
- Interacted with unknown contract 0x...
  `.trim();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>AI-Powered Anomaly Detection</CardTitle>
            <CardDescription>
              Detect bot behavior and other anomalies in wallet activity.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="grid gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="walletAddress">Wallet Address</Label>
              <Input
                id="walletAddress"
                name="walletAddress"
                placeholder="0x..."
                defaultValue={defaultWalletAddress}
                required
              />
              {state.errors?.walletAddress && (
                <p className="text-sm text-destructive">
                  {state.errors.walletAddress}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="transactionHistory">Transaction History</Label>
            <Textarea
              id="transactionHistory"
              name="transactionHistory"
              placeholder="Paste transaction history here..."
              className="min-h-[120px] resize-y font-mono text-xs"
              defaultValue={defaultTransactionHistory}
              required
            />
            {state.errors?.transactionHistory && (
              <p className="text-sm text-destructive">
                {state.errors.transactionHistory}
              </p>
            )}
          </div>

          {state.data && (
            <div>
              <Label>Analysis Result</Label>
              {state.data.isAnomalous ? (
                <Alert variant="destructive" className="mt-2">
                  <TriangleAlert className="h-4 w-4" />
                  <AlertTitle>Anomaly Detected!</AlertTitle>
                  <AlertDescription>
                    {state.data.anomalyExplanation}
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="mt-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>No Anomalies Found</AlertTitle>
                  <AlertDescription>
                    {state.data.anomalyExplanation}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between border-t px-6 py-4">
          <p className="text-sm text-muted-foreground">
            Powered by GenAI
          </p>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
