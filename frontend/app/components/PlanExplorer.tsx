"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export function PlanExplorer() {
  const steps = [
    { id: 1, title: "Analyze Request", status: "completed", time: "2s" },
    { id: 2, title: "Generate Plan", status: "completed", time: "5s" },
    { id: 3, title: "Implement Fix", status: "in-progress", time: "Running..." },
    { id: 4, title: "Verify Changes", status: "pending", time: "-" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Execution Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative border-l border-gray-200 ml-3 space-y-6">
          {steps.map((step) => (
            <div key={step.id} className="mb-10 ml-6">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-white rounded-full -left-3 ring-4 ring-white">
                {step.status === "completed" ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : step.status === "in-progress" ? (
                  <Clock className="w-6 h-6 text-blue-500 animate-pulse" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
              </span>
              <div className="flex justify-between items-center">
                <h3 className="flex items-center mb-1 text-sm font-semibold text-gray-900">
                  {step.title}
                </h3>
                <span className="text-xs text-gray-500">{step.time}</span>
              </div>
              <p className="mb-4 text-xs font-normal text-gray-500">
                Step details would go here...
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
