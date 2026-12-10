"use client";

import { memo, useLayoutEffect, useRef, useState } from "react";

import { getByPath } from "@/lib/profileText";
import { cn } from "@/lib/utils";

import { useInlineEdit } from "./InlineEditContext";

type EditKind = "text" | "int";
type EditTone = "default" | "inverse";

function placeCaretAtEnd(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  const selection = window.getSelection();
  if (!selection) return;
  selection.removeAllRanges();
  selection.addRange(range);
}

function readText(el: HTMLElement | null, multiline: boolean): string {
  if (!el) return "";
  const raw = el.innerText.replace(/\u00a0/g, " ");
  if (!multiline) return raw.replace(/\s+/g, " ").trim();
  return raw.replace(/\r\n/g, "\n").replace(/\n$/, "");
}

function insertPlainText(text: string) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const range = selection.getRangeAt(0);
  range.deleteContents();
  const node = document.createTextNode(text);
  range.insertNode(node);
  range.setStartAfter(node);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
}

const EditingText = memo(function EditingText({
  initial,
  className,
  multiline,
  tone,
  path,
  onCommit,
  onCancel,
}: {
  initial: string;
  className?: string;
  multiline: boolean;
  tone: EditTone;
  path: string;
  onCommit: (next: string) => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = initial;
    el.focus();
    placeCaretAtEnd(el);
    const frame = requestAnimationFrame(() => {
      if (!el.isConnected || document.activeElement !== el) return;
      if (readText(el, multiline) !== initial) return;
      placeCaretAtEnd(el);
    });
    return () => cancelAnimationFrame(frame);
  }, [initial, multiline]);

  function finish(mode: "commit" | "cancel") {
    if (done.current) return;
    done.current = true;
    if (mode === "cancel") {
      onCancel();
      return;
    }
    onCommit(readText(ref.current, multiline));
  }

  return (
    <>
      <span
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline={multiline}
        data-edit-path={path}
        data-editing="true"
        spellCheck={false}
        className={cn(
          "cursor-text rounded-sm outline-none",
          tone === "inverse"
            ? "ring-1 ring-white"
            : "ring-1 ring-[#c8102e] ring-offset-1 ring-offset-white",
          className,
        )}
        onBlur={() => finish("commit")}
        onPaste={(event) => {
          event.preventDefault();
          let text = event.clipboardData.getData("text/plain");
          if (!multiline) text = text.replace(/\s+/g, " ").trim();
          insertPlainText(text);
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.key === "Process") return;
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            finish("cancel");
            return;
          }
          if (event.key === "Enter" && !(multiline && event.shiftKey)) {
            event.preventDefault();
            event.currentTarget.blur();
          }
        }}
      />
      <span
        className={cn(
          "ml-1 inline-block align-middle whitespace-nowrap rounded px-1 py-0.5 text-[10px] font-medium leading-none",
          tone === "inverse" ? "bg-white text-[#c8102e]" : "bg-[#c8102e] text-white",
        )}
      >
        编辑中
      </span>
    </>
  );
}, () => true);

export function Edit({
  path,
  kind = "text",
  multiline = false,
  tone = "default",
  className,
}: {
  path: string;
  kind?: EditKind;
  multiline?: boolean;
  tone?: EditTone;
  className?: string;
}) {
  const ctx = useInlineEdit();
  const [editing, setEditing] = useState(false);
  const raw = getByPath(ctx.draft, path);
  const value = raw === undefined || raw === null ? "" : String(raw);
  const latest = useRef({ ctx, path, kind, value });
  latest.current = { ctx, path, kind, value };
  const api = useRef({
    commit: (next: string) => {
      const current = latest.current;
      setEditing(false);
      if (next === current.value) return;
      if (current.kind === "int") {
        if (!/^-?\d+$/.test(next)) return;
        current.ctx.updatePath(current.path, Number(next));
        return;
      }
      current.ctx.updatePath(current.path, next);
    },
    cancel: () => setEditing(false),
  });

  if (editing) {
    return (
      <EditingText
        initial={value}
        className={className}
        multiline={multiline}
        tone={tone}
        path={path}
        onCommit={api.current.commit}
        onCancel={api.current.cancel}
      />
    );
  }

  return (
    <span
      data-edit-path={path}
      tabIndex={0}
      className={cn(
        "cursor-text rounded-sm ring-offset-1 ring-offset-white focus-visible:ring-1 focus-visible:ring-[#c8102e]",
        tone === "inverse"
          ? "hover:ring-1 hover:ring-white"
          : "hover:ring-1 hover:ring-[#c8102e]/50",
        !value && "inline-block min-w-[0.75rem]",
        className,
      )}
      onClick={(event) => {
        event.stopPropagation();
        setEditing(true);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setEditing(true);
        }
      }}
    >
      {value || "\u00a0"}
    </span>
  );
}
