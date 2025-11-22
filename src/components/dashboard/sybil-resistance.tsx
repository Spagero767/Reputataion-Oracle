import { ShieldCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function SybilResistance() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Sybil Resistance</CardTitle>
        <CardDescription>Protection against manipulation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">92</span>
            <span className="text-sm font-medium text-muted-foreground">/ 100</span>
        </div>
        <Progress value={92} aria-label="92% Sybil resistance" />
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <span>Highly resistant to Sybil attacks.</span>
        </p>
      </CardContent>
    </Card>
  );
}
