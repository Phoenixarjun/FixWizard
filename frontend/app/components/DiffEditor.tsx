"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DiffEditor() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Diff Viewer</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-slate-950 text-slate-50 p-4 rounded-md font-mono text-sm h-[300px] overflow-auto">
          <div className="text-gray-500">src/utils/example.py</div>
          <div className="mt-2">
            <div className="text-red-400">- def broken_function():</div>
            <div className="text-red-400">-     return "error"</div>
            <div className="text-green-400">+ def fixed_function():</div>
            <div className="text-green-400">+     return "success"</div>
            <div className="text-gray-400">  </div>
            <div className="text-gray-400">  def other_function():</div>
            <div className="text-gray-400">      pass</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
