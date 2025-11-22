"use client";

import { CheckCircle2 } from "lucide-react";
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const chartData = [{ name: "score", value: 78.5, fill: "var(--color-chart-1)" }];
const score = 785;
const scoreLevel = "Excellent";

export function ReputationScore() {
  return (
    <Card className="md:col-span-2 lg:col-span-1 xl:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">
          Overall Reputation Score
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center pt-4 sm:flex-row sm:pt-0">
        <div className="relative h-48 w-48 flex-shrink-0 sm:h-56 sm:w-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="80%"
              outerRadius="100%"
              data={chartData}
              startAngle={90}
              endAngle={450}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: "hsl(var(--secondary))" }}
                dataKey="value"
                cornerRadius={10}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
              {score}
            </p>
            <p className="text-sm text-muted-foreground">/ 1000</p>
          </div>
        </div>
        <div className="mt-4 flex flex-col items-center text-center sm:ml-6 sm:mt-0 sm:items-start sm:text-left">
          <p className="text-2xl font-semibold">{scoreLevel} Standing</p>
          <p className="text-muted-foreground">
            Your score is in the top 15% of wallets.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-md bg-accent/10 p-2 text-sm font-medium text-accent-foreground">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span className="text-accent">Eligible for all airdrops</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
