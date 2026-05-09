"use client";

import { useEffect, useState } from "react";
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  useConfigureSuggestions,
} from "@copilotkit/react-core/v2";

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <>{children}</>;
}

function StoryInner() {
  useConfigureSuggestions({
    available: "before-first-message",
    suggestions: [
      {
        title: "Bug no die",
        message:
          "I have been on this same bug for four hours. The fix keeps not fixing it.",
      },
      {
        title: "Test work, CI no",
        message:
          "It works on my machine but CI fails and I cannot reproduce. I want to scream.",
      },
      {
        title: "Refactor eat me",
        message:
          "I started a small refactor three days ago and now nothing compiles and I do not remember why I started.",
      },
      {
        title: "Cursor blink at me",
        message:
          "I do not even know what to ask. I am just sitting here and the cursor is blinking at me.",
      },
    ],
  });

  return (
    <div className="h-full w-full">
      <CopilotChat />
    </div>
  );
}

export default function StoryPage() {
  return (
    <ClientOnly>
      <main className="flex h-screen flex-col bg-background">
        <header className="border-b border-border bg-card/40 px-8 py-5">
          <h1 className="text-2xl font-semibold tracking-tight">
            Coder&apos;s Magic Cookie 🥠
          </h1>
          <p className="mt-1 text-sm text-muted-foreground italic">
            Tell me what bug you, friend. I help.
          </p>
        </header>
        <div className="flex min-h-0 flex-1">
          <CopilotChatConfigurationProvider agentId="story">
            <StoryInner />
          </CopilotChatConfigurationProvider>
        </div>
      </main>
    </ClientOnly>
  );
}
