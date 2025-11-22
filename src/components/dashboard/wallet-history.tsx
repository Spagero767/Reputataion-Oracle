import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const transactions = [
  {
    type: "Receive",
    token: "ETH",
    amount: "0.5",
    from: "Airdrop",
    date: "2 days ago",
  },
  {
    type: "Send",
    token: "USDC",
    amount: "1,200",
    from: "Uniswap",
    date: "3 days ago",
  },
  {
    type: "Receive",
    token: "OP",
    amount: "500",
    from: "Quest Reward",
    date: "5 days ago",
  },
  {
    type: "Send",
    token: "ETH",
    amount: "0.1",
    from: "Mint NFT",
    date: "1 week ago",
  },
];

export function WalletHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet History</CardTitle>
        <CardDescription>
          Recent transactions contributing to your score.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((tx, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                  {tx.type === "Receive" ? (
                    <ArrowDownLeft className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-red-500" />
                  )}
                </div>
                <div>
                  <p className="font-medium">
                    {tx.type} {tx.amount} {tx.token}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {tx.type === 'Receive' ? 'From' : 'To'}: {tx.from}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{tx.date}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
