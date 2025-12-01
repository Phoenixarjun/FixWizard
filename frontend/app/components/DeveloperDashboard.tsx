"use client";

import React from 'react';
import { AgentPlayground } from './AgentPlayground';
import { ModelSelector } from './ModelSelector';
import { LiveLogsPanel } from './LiveLogsPanel';
import { PlanExplorer } from './PlanExplorer';
import { DiffEditor } from './DiffEditor';
import { TestRunnerUI } from './TestRunnerUI';
import { DocsPanel } from './DocsPanel';
import { TelemetryPanel } from './TelemetryPanel';
import { SelfTestRunner } from './SelfTestRunner';
import { BenchmarkViewer } from './BenchmarkViewer';
import { ErrorOverlay } from './ErrorOverlay';

export function DeveloperDashboard() {
  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen dark:bg-background">
      <ErrorOverlay />
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">FixWizard Developer Console</h1>
        <ModelSelector />
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Controls & Logs */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <AgentPlayground />
          <LiveLogsPanel />
          <TelemetryPanel />
          <SelfTestRunner />
        </div>

        {/* Middle Column: Execution & State */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          <PlanExplorer />
          <DiffEditor />
          <TestRunnerUI />
        </div>

        {/* Right Column: Docs & Benchmarks */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <DocsPanel />
          <BenchmarkViewer />
        </div>
      </div>
    </div>
  );
}
