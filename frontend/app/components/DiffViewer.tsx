"use client";
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface Props {
  diff: string;
}

export default function DiffViewer({ diff }: Props) {
  return (
    <Card className="bg-muted/50">
      <CardHeader>
        <CardTitle className="text-lg">Code Changes</CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="whitespace-pre-wrap text-xs font-mono overflow-auto max-h-[400px]">{diff || "No changes yet."}</pre>
      </CardContent>
    </Card>
  );
}
