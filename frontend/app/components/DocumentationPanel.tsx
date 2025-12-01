"use client";
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function DocumentationPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Documentation</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Documentation will appear here.</p>
      </CardContent>
    </Card>
  );
}
