"use client";
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface Props {
  results: any;
}

export default function TestResults({ results }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Test Results</CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="text-xs font-mono bg-black text-green-400 p-2 rounded overflow-auto max-h-[200px]">
          {JSON.stringify(results, null, 2)}
        </pre>
      </CardContent>
    </Card>
  );
}
