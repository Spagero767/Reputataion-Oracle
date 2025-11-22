import { Coins, Network, Repeat } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const protocols = [
  {
    name: "Uniswap",
    category: "DEX",
    interactions: 128,
    icon: Repeat,
  },
  {
    name: "Aave",
    category: "Lending",
    interactions: 75,
    icon: Coins,
  },
  {
    name: "Lens Protocol",
    category: "Social",
    interactions: 256,
    icon: Network,
  },
  {
    name: "Compound",
    category: "Lending",
    interactions: 42,
    icon: Coins,
  },
];

export function ProtocolUsage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Protocol Usage</CardTitle>
        <CardDescription>
          Engagement across different protocols.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Protocol</TableHead>
              <TableHead className="text-right">Interactions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {protocols.map((protocol) => (
              <TableRow key={protocol.name}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                        <protocol.icon className="h-4 w-4 text-secondary-foreground" />
                    </div>
                    <div>
                        <div className="font-medium">{protocol.name}</div>
                        <div className="text-xs text-muted-foreground">{protocol.category}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">{protocol.interactions}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
