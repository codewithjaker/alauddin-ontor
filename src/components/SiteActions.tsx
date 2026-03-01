// components/SiteActions.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Info } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function SiteActions() {
  // Example: last updated timestamp (you could fetch this from a CMS or static data)
  const lastUpdated = new Date("2025-03-06T10:00:00Z"); // Replace with real data
  const timeAgo = formatDistanceToNow(lastUpdated, { addSuffix: true });

  const handleReportAbuse = () => {
    // Open a modal or navigate to abuse report form
    window.open(
      "https://support.google.com/sites/answer/7238880?hl=en",
      "_blank",
    );
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-full shadow-lg"
            aria-label="Site actions"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Site Info</DropdownMenuLabel>
          <DropdownMenuItem disabled className="opacity-70">
            <Info className="mr-2 h-4 w-4" />
            <span>Page updated {timeAgo}</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <a
              href="https://sites.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Sites
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleReportAbuse}>
            Report abuse
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
