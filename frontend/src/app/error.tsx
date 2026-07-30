"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-2xl mx-auto text-center py-20 space-y-8 animate-in fade-in duration-200">
          <div className="flex justify-center">
            <div className="p-6 bg-danger/5 border border-danger/20 rounded-2xl">
              <AlertTriangle className="h-16 w-16 text-danger opacity-70" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-black text-text-primary">Something went wrong</h1>
            <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
              An unexpected error occurred. Your resume data is safe in your browser&#39;s local
              storage and won&#39;t be affected.
            </p>
            {error?.message && (
              <p className="text-xs text-danger/70 font-mono bg-danger/5 border border-danger/10 px-4 py-2 rounded-lg">
                {error.message}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-accent-hover transition-all duration-150"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-semibold text-text-primary hover:bg-background transition-all duration-150 shadow-sm"
            >
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
