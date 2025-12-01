"use client";
import React, { useState } from 'react';
import { ModelSelector } from './components/ModelSelector';
import PlanViewer from './components/PlanViewer';
import DiffViewer from './components/DiffViewer';
import TestResults from './components/TestResults';
import DocumentationPanel from './components/DocumentationPanel';
import { TelemetryPanel } from './components/TelemetryPanel';
import { SelfTestRunner } from './components/SelfTestRunner';
import { BenchmarkViewer } from './components/BenchmarkViewer';
import { fixwizardApi } from './api/fixwizard';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [request, setRequest] = useState("");
  const [model, setModel] = useState("gpt-4o");
  const [threadId, setThreadId] = useState("");
  const [state, setState] = useState<any>(null);

  const handleStart = async (model: string) => {
    console.log("Starting task with request:", request, "Model:", model);
    if (!request) return;
    try {
      console.log("Calling startTask API...");
      const res = await fixwizardApi.startTask(request, model);
      console.log("Task started, Thread ID:", res.thread_id);
      setThreadId(res.thread_id);
      
      console.log("Triggering task execution...");
      await fixwizardApi.runTask(res.thread_id);
      console.log("Task execution triggered");

      refreshState(res.thread_id);
    } catch (e) {
      console.error("Error in handleStart:", e);
    }
  };

  const refreshState = async (tid: string) => {
    if (!tid || tid === "undefined") return;
    try {
      console.log("Fetching state for:", tid);
      const s = await fixwizardApi.getState(tid);
      console.log("Received state:", s);
      setState(s);
    } catch (e) {
      console.error("Error fetching state:", e);
    }
  };

  return (
    <main className="flex min-h-screen flex-col p-8 gap-6 bg-background text-foreground">
      <h1 className="text-4xl font-bold tracking-tight">FixWizard Control Center</h1>
      
      <div className="grid grid-cols-12 gap-6 w-full h-[calc(100vh-150px)]">
        <div className="col-span-3 flex flex-col gap-6">
          <Card>
            <CardContent className="p-4 flex flex-col gap-4">
               <Textarea 
                 className="min-h-[100px]" 
                 placeholder="Describe your task..."
                 value={request}
                 onChange={e => setRequest(e.target.value)}
               />
               <ModelSelector onSelect={setModel} />
               <Button 
                 onClick={() => handleStart(model)} 
                 disabled={!request}
                 className="w-full"
               >
                 Start FixWizard
               </Button>
            </CardContent>
          </Card>
          <DocumentationPanel />
        </div>
        
        <div className="col-span-6 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 overflow-auto">
            <PlanViewer plan={state?.plan} currentStep={state?.current_step} />
          </div>
          <div className="flex-1 overflow-auto">
            <DiffViewer diff={state?.patch} />
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-6">
           <TestResults results={state?.test_results} />
           {threadId && (
             <Button 
               onClick={() => refreshState(threadId)}
               className="w-full"
             >
               Refresh State
             </Button>
           )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="space-y-8">
          <TelemetryPanel />
          <SelfTestRunner />
        </div>
        <div>
          <BenchmarkViewer />
        </div>
      </div>
    </main>
  );
}
