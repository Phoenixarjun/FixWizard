"use client";
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface Props {
  plan: string;
  currentStep: number;
}

export default function PlanViewer({ plan, currentStep }: Props) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">Implementation Plan</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <pre className="whitespace-pre-wrap text-sm font-mono bg-muted p-2 rounded">{plan || "No plan generated yet."}</pre>
        <div className="mt-2 text-xs text-muted-foreground">Current Step: {currentStep}</div>
      </CardContent>
    </Card>
  );
}
