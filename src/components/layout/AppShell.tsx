import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { env } from "@/lib/env";
import { useAppStore } from "@/store/useAppStore";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const reducedMotion = useReducedMotion();
  const toggleReducedMotion = useAppStore((state) => state.toggleReducedMotion);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Langsung ke konten utama
      </a>

      <header className="border-b border-border bg-surface/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            <span>{env.appName}</span>
          </div>

          <nav aria-label="Pengaturan tampilan">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
            >
              {reducedMotion ? "Animasi: Minimal" : "Animasi: Aktif"}
            </Button>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer className="border-t border-border py-4 text-center text-xs text-muted">
        {env.appName} — Platform Pembelajaran STEM Interaktif 3D
      </footer>
    </div>
  );
}
