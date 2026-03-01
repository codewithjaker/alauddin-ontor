// components/SkipLinks.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function SkipLinks() {
  return (
    <div className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:top-4 focus-within:left-4 z-[100]">
      <Button asChild variant="default" className="mr-2">
        <a href="#main-content">Skip to main content</a>
      </Button>
      <Button asChild variant="default">
        <a href="#navigation">Skip to navigation</a>
      </Button>
    </div>
  );
}
