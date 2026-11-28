"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  FolderOpen,
  X,
} from "lucide-react";
import {
  IDE_ROOT_FILES,
  IDE_TREE_FOLDERS,
  type IdeTreeFile,
} from "@/data/ide-files";
import { useDrawerDrag } from "@/lib/use-drawer-drag";

interface IdeSidebarProps {
  readonly mobileOpen: boolean;
  readonly onMobileOpenChange: (open: boolean) => void;
  readonly onSelectFilePreview: (file: IdeTreeFile) => void;
}

function accentColorClass(accent: IdeTreeFile["accent"]): string {
  switch (accent) {
    case "cyan":
      return "text-[var(--accent-cyan)]";
    case "magenta":
      return "text-[var(--accent)]";
    case "gold":
      return "text-[var(--accent-gold)]";
    case "mint":
      return "text-[var(--signal-live)]";
    case "muted":
      return "text-[var(--text-muted)]";
  }
}

function FileTreeBody({
  onSelectFilePreview,
  onNavigate,
}: {
  readonly onSelectFilePreview: (file: IdeTreeFile) => void;
  readonly onNavigate?: () => void;
}) {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    "sections-dir": true,
    "workspace-dir": true,
  });

  function toggleFolder(id: string) {
    setOpenFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function renderFileItem(file: IdeTreeFile, indented: boolean) {
    const commonClass = `tactile-press flex w-full items-center justify-between gap-2 rounded-md py-1.5 pr-2 text-left text-xs text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] ${
      indented ? "pl-3" : "pl-2"
    }`;

    const body = (
      <>
        <span className="flex min-w-0 items-start gap-2">
          <FileCode2
            className={`mt-0.5 size-3.5 shrink-0 ${accentColorClass(file.accent)}`}
            aria-hidden="true"
          />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-medium text-[var(--text)]">{file.label}</span>
            <span className="truncate font-mono text-[10px] text-[var(--text-subtle)]">
              {file.name}
            </span>
          </span>
        </span>
        {file.badge && (
          <span className="shrink-0 font-mono text-[10px] text-[var(--text-subtle)]">
            {file.badge}
          </span>
        )}
      </>
    );

    if (file.sectionHref) {
      return (
        <li key={file.id}>
          <a
            href={file.sectionHref}
            onClick={onNavigate}
            className={commonClass}
          >
            {body}
          </a>
        </li>
      );
    }

    return (
      <li key={file.id}>
        <button
          type="button"
          data-testid={`explorer-file-${file.id}`}
          onClick={() => {
            onSelectFilePreview(file);
            onNavigate?.();
          }}
          className={commonClass}
        >
          {body}
        </button>
      </li>
    );
  }

  return (
    <div className="p-3">
      <p className="px-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-subtle)]">
        Portfolio Map
      </p>

      <div className="mt-3">
        <div className="flex items-center gap-1.5 px-1.5 py-1 font-mono text-[11px] font-semibold text-[var(--text)]">
          <ChevronDown className="size-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
          <FolderOpen className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>DINESH KATARIYA</span>
        </div>

        <div className="mt-1 space-y-1 pl-2">
          {IDE_TREE_FOLDERS.map((folder) => {
            const isOpen = openFolders[folder.id] ?? folder.defaultOpen;
            return (
              <div key={folder.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFolder(folder.id)}
                  className="tactile-press flex w-full items-center gap-1.5 rounded px-1.5 py-1 font-mono text-xs text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
                >
                  {isOpen ? (
                    <ChevronDown className="size-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="size-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="size-3.5 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                  ) : (
                    <Folder className="size-3.5 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                  )}
                  <span>{folder.name}</span>
                </button>

                {isOpen && (
                  <ul className="mt-0.5 space-y-0.5 pl-3">
                    {folder.files.map((file) => renderFileItem(file, true))}
                  </ul>
                )}
              </div>
            );
          })}

          <ul className="space-y-0.5 pt-1">
            {IDE_ROOT_FILES.map((file) => renderFileItem(file, false))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 p-3 font-mono text-[11px]">
        <p className="text-[var(--text-subtle)]">{`// shortcuts`}</p>
        <p className="mt-1 text-[var(--accent-cyan)]">⌘K · Quick Jump</p>
        <p className="text-[var(--accent)]">⌘L · Ask AI Guide</p>
      </div>
    </div>
  );
}

export function IdeSidebar({
  mobileOpen,
  onMobileOpenChange,
  onSelectFilePreview,
}: IdeSidebarProps) {
  const { elementRef, dragHandleProps } = useDrawerDrag<HTMLDivElement>({
    axis: "x",
    dismissDirection: -1,
    onDismiss: () => onMobileOpenChange(false),
  });

  return (
    <>
      <aside
        aria-label="Portfolio sections explorer"
        className="hidden w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)]/55 lg:block"
      >
        <div className="sticky top-[89px]">
          <FileTreeBody onSelectFilePreview={onSelectFilePreview} />
        </div>
      </aside>

      <Dialog.Root open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <Dialog.Portal>
          <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-black/60 lg:hidden" />
          <Dialog.Popup
            ref={elementRef}
            {...dragHandleProps}
            data-testid="mobile-explorer-drawer"
            aria-label="Portfolio sections explorer"
            className="drawer-panel-left fixed inset-y-0 left-0 z-50 w-72 touch-pan-y overflow-y-auto border-r border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <Dialog.Title className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                Portfolio Sections
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close sections explorer"
                className="tactile-press inline-flex size-7 items-center justify-center rounded text-[var(--text-subtle)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
              >
                <X className="size-4" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <FileTreeBody
              onSelectFilePreview={onSelectFilePreview}
              onNavigate={() => onMobileOpenChange(false)}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
