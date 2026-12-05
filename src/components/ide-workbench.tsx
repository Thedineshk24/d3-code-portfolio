"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { FileCode2, X } from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { CliBootOverlay, openCliBootOverlay } from "@/components/cli-boot-overlay";
import { CommandPalette } from "@/components/command-palette";
import { ContactSection } from "@/components/contact-section";
import { CursorAiPanel } from "@/components/cursor-ai-panel";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { IdeSidebar } from "@/components/ide-sidebar";
import { IdeTerminal } from "@/components/ide-terminal";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowSection } from "@/components/workflow-section";
import type { IdeTreeFile } from "@/data/ide-files";
import type {
  ExperienceEntry,
  FeaturedProject,
  HeroSchematicNodeSpec,
  HeroSkillNodeId,
  PortfolioOwner,
  WorkflowStage,
} from "@/types/portfolio";

interface IdeWorkbenchProps {
  readonly owner: PortfolioOwner;
  readonly schematicNodes: readonly HeroSchematicNodeSpec[];
  readonly schematicEdges: readonly [HeroSkillNodeId, HeroSkillNodeId][];
  readonly projects: readonly FeaturedProject[];
  readonly experience: readonly ExperienceEntry[];
  readonly workflow: readonly WorkflowStage[];
}

export function IdeWorkbench({
  owner,
  schematicNodes,
  schematicEdges,
  projects,
  experience,
  workflow,
}: IdeWorkbenchProps) {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [mobileExplorerOpen, setMobileExplorerOpen] = useState(false);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(
    null,
  );
  const [previewFile, setPreviewFile] = useState<IdeTreeFile | null>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "l"
      ) {
        event.preventDefault();
        setAiPanelOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <HeroSection
        owner={owner}
        schematicNodes={schematicNodes}
        schematicEdges={schematicEdges}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <div
        id="workbench"
        className="portfolio-workbench-shell min-h-screen bg-[var(--bg)] text-[var(--text)]"
      >
        <SiteHeader
          aiPanelOpen={aiPanelOpen}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onToggleAiPanel={() => setAiPanelOpen((prev) => !prev)}
          onOpenMobileExplorer={() => setMobileExplorerOpen(true)}
        />

        <div className="mx-auto flex max-w-7xl">
          <IdeSidebar
            mobileOpen={mobileExplorerOpen}
            onMobileOpenChange={setMobileExplorerOpen}
            onSelectFilePreview={(file) => setPreviewFile(file)}
          />

          <main className="min-w-0 flex-1">
            <ProjectsSection
              projects={projects}
              selectedSlug={selectedProjectSlug}
              onSelectSlug={setSelectedProjectSlug}
            />
            <ExperienceSection entries={experience} owner={owner} />
            <WorkflowSection stages={workflow} />
            <AboutSection owner={owner} />
            <ContactSection owner={owner} />
          </main>

          <CursorAiPanel
            open={aiPanelOpen}
            onClose={() => setAiPanelOpen(false)}
            onOpenProject={(slug) => setSelectedProjectSlug(slug)}
          />
        </div>

        <IdeTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onOpenProject={(slug) => setSelectedProjectSlug(slug)}
          onReplayBoot={openCliBootOverlay}
        />

        <SiteFooter
          owner={owner}
          terminalOpen={terminalOpen}
          onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
          onOpenAiPanel={() => setAiPanelOpen(true)}
        />

        <CommandPalette
          open={commandPaletteOpen}
          onOpenChange={setCommandPaletteOpen}
          projects={projects}
          email={owner.email}
          onSelectProject={(slug) => setSelectedProjectSlug(slug)}
          onToggleAi={() => setAiPanelOpen((prev) => !prev)}
          onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        />

        <Dialog.Root
          open={previewFile !== null}
          onOpenChange={(open) => {
            if (!open) {
              setPreviewFile(null);
            }
          }}
        >
          <Dialog.Portal>
            <Dialog.Backdrop className="modal-backdrop fixed inset-0 z-50 bg-black/60" />
            <Dialog.Popup
              data-testid="virtual-file-preview"
              className="modal-dialog fixed top-1/2 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl"
            >
              {previewFile && (
                <>
                  <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5">
                    <Dialog.Title className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-cyan)]">
                      <FileCode2 className="size-3.5" aria-hidden="true" />
                      <span>
                        {previewFile.label} ({previewFile.path})
                      </span>
                    </Dialog.Title>
                    <Dialog.Close
                      aria-label="Close file preview"
                      className="tactile-press inline-flex size-7 items-center justify-center rounded text-[var(--text-subtle)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </Dialog.Close>
                  </div>
                  <pre className="max-h-[70vh] overflow-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    <code>{previewFile.previewContent}</code>
                  </pre>
                </>
              )}
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <CliBootOverlay
        onOpenProject={(slug) => setSelectedProjectSlug(slug)}
      />
    </>
  );
}
