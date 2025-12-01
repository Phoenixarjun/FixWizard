"use client";

import React, { useState, useEffect } from 'react';
import { AlertCircle, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ErrorMessage {
  id: string;
  title: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
  timestamp: number;
}

export function ErrorOverlay() {
  const [errors, setErrors] = useState<ErrorMessage[]>([]);

  // Mock error listener (in real app, this would listen to a global error store or event bus)
  useEffect(() => {
    const handleGlobalError = (event: CustomEvent<ErrorMessage>) => {
      setErrors(prev => [...prev, event.detail]);
    };

    window.addEventListener('fixwizard-error' as any, handleGlobalError as any);
    return () => window.removeEventListener('fixwizard-error' as any, handleGlobalError as any);
  }, []);

  const dismiss = (id: string) => {
    setErrors(prev => prev.filter(e => e.id !== id));
  };

  if (errors.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[400px] max-w-full">
      {errors.map(error => (
        <Alert key={error.id} variant={error.severity === 'error' ? "destructive" : "default"} className="relative shadow-lg animate-in slide-in-from-right">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{error.title}</AlertTitle>
          <AlertDescription className="mt-1 text-xs">
            {error.message}
          </AlertDescription>
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-1 right-1 h-6 w-6" 
            onClick={() => dismiss(error.id)}
          >
            <X className="h-3 w-3" />
          </Button>
        </Alert>
      ))}
    </div>
  );
}

// Helper to trigger errors
export const triggerError = (title: string, message: string, severity: 'error' | 'warning' | 'info' = 'error') => {
  const event = new CustomEvent('fixwizard-error', {
    detail: {
      id: Math.random().toString(36).substring(7),
      title,
      message,
      severity,
      timestamp: Date.now()
    }
  });
  window.dispatchEvent(event);
};
