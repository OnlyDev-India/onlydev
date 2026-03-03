"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Strikethrough,
  Minus,
} from "lucide-react";

function toTiptapContent(html: string): string {
  const trimmed = html?.trim() ?? "";
  if (!trimmed) return "<p></p>";
  // If it looks like plain text (no tags), wrap in paragraph for Tiptap
  if (!/^<[a-z][\s\S]*>/i.test(trimmed)) return `<p>${trimmed}</p>`;
  return trimmed;
}

export interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  id?: string;
  className?: string;
  minHeight?: string;
  disabled?: boolean;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Write something…",
  id,
  className,
  minHeight = "120px",
  disabled = false,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: toTiptapContent(value),
    editable: !disabled,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        "data-placeholder": placeholder,
        class: "prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[80px] px-3 py-2",
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      // Normalize empty state to ""
      const out = html === "<p></p>" ? "" : html;
      onChange(out);
    },
  });

  // Sync controlled value when it changes externally (e.g. reset form)
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    const next = toTiptapContent(value);
    if (current !== next) {
      editor.commands.setContent(next);
    }
  }, [value, editor]);

  if (!editor) return null;

  return (
    <div
      className={cn(
        "border-input bg-transparent w-full min-w-0 rounded-md border shadow-xs transition-[color,box-shadow]",
        "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      style={{ minHeight }}
      aria-disabled={disabled}
    >
      <div className="flex flex-wrap items-center gap-0.5 border-b border-border/50 p-1">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive("bold")}
          title="Bold"
          ariaLabel="Bold"
        >
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive("italic")}
          title="Italic"
          ariaLabel="Italic"
        >
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive("strike")}
          title="Strikethrough"
          ariaLabel="Strikethrough"
        >
          <Strikethrough className="size-4" />
        </ToolbarButton>
        <span className="bg-border mx-0.5 h-4 w-px" aria-hidden />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive("bulletList")}
          title="Bullet list"
          ariaLabel="Bullet list"
        >
          <List className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive("orderedList")}
          title="Numbered list"
          ariaLabel="Numbered list"
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive("blockquote")}
          title="Quote"
          ariaLabel="Quote"
        >
          <Quote className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Horizontal rule"
          ariaLabel="Horizontal rule"
        >
          <Minus className="size-4" />
        </ToolbarButton>
      </div>
      <div className="rich-text-editor-content" id={id}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

function ToolbarButton({
  onClick,
  isActive,
  title,
  ariaLabel,
  children,
}: {
  onClick: () => void;
  isActive?: boolean;
  title: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("size-8", isActive && "bg-muted text-foreground")}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </Button>
  );
}

/** Strip HTML tags for plain-text preview (e.g. in tables). */
export function stripHtml(html: string): string {
  if (!html?.trim()) return "";
  if (typeof document === "undefined") {
    return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }
  const div = document.createElement("div");
  div.innerHTML = html;
  return (div.textContent ?? div.innerText ?? "").replace(/\s+/g, " ").trim();
}
