"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TestRunnerUI() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Test Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 border rounded bg-green-50 border-green-200">
            <span className="text-sm font-medium">test_login.py</span>
            <Badge className="bg-green-500">PASS</Badge>
          </div>
          <div className="flex items-center justify-between p-2 border rounded bg-red-50 border-red-200">
            <span className="text-sm font-medium">test_checkout.py</span>
            <Badge variant="destructive">FAIL</Badge>
          </div>
          <div className="pl-4 text-xs text-red-600 font-mono">
            AssertionError: Expected 200 but got 500
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
