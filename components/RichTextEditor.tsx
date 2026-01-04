'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import { Block } from '@/types';
import { useEffect, useRef } from 'react';

interface RichTextEditorProps {
  block: Block;
  onUpdate: (content: string) => void;
  onSlashCommand?: (query: string) => void;
  onCommandMenuKeyDown?: (event: KeyboardEvent) => boolean;
  placeholder?: string;
  className?: string;
}

export default function RichTextEditor({
  block,
  onUpdate,
  onSlashCommand,
  onCommandMenuKeyDown,
  placeholder = 'Type "/" for commands',
  className = '',
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 dark:text-blue-400 underline',
        },
      }),
    ],
    content: block.content,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onUpdate(html);
      
      // Check for slash command
      if (onSlashCommand) {
        const { $from } = editor.state.selection;
        const textBeforeCursor = editor.state.doc.textBetween(0, $from.pos);
        const lines = textBeforeCursor.split('\n');
        const currentLine = lines[lines.length - 1] || '';
        
        if (currentLine === '/' || (currentLine.startsWith('/') && currentLine.length > 1 && !currentLine.includes(' '))) {
          onSlashCommand(currentLine.slice(1));
        } else {
          // Close menu if not on a slash command line
          onSlashCommand('');
        }
      }
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[1.5rem]',
      },
      handleKeyDown: (view, event) => {
        if (onCommandMenuKeyDown) {
          const handled = onCommandMenuKeyDown(event);
          if (handled) {
            return true; // Event was handled
          }
        }
        return false; // Let editor handle normally
      },
    },
  });

  const lastBlockType = useRef(block.type);
  
  useEffect(() => {
    if (!editor || lastBlockType.current === block.type) return;
    
    // Only apply block type formatting when type actually changes
    if (block.type === 'heading1') {
      editor.chain().setHeading({ level: 1 }).run();
    } else if (block.type === 'heading2') {
      editor.chain().setHeading({ level: 2 }).run();
    } else if (block.type === 'heading3') {
      editor.chain().setHeading({ level: 3 }).run();
    } else if (block.type === 'quote') {
      if (!editor.isActive('blockquote')) {
        editor.chain().toggleBlockquote().run();
      }
    } else if (block.type === 'code') {
      if (!editor.isActive('codeBlock')) {
        editor.chain().toggleCodeBlock().run();
      }
    } else {
      // Reset to paragraph for other types
      editor.chain().setParagraph().run();
    }
    
    lastBlockType.current = block.type;
  }, [block.type, editor]);

  useEffect(() => {
    if (editor && editor.getHTML() !== block.content) {
      const { from, to } = editor.state.selection;
      editor.commands.setContent(block.content, { emitUpdate: false });
      // Try to restore cursor position
      try {
        editor.commands.setTextSelection({ from, to });
      } catch {
        // If position is invalid, just set to end
        editor.commands.setTextSelection(editor.state.doc.content.size);
      }
    }
  }, [block.content, editor]);

  if (!editor) {
    return null;
  }

  const getBlockClass = () => {
    switch (block.type) {
      case 'heading1':
        return 'text-3xl font-bold';
      case 'heading2':
        return 'text-2xl font-semibold';
      case 'heading3':
        return 'text-xl font-semibold';
      case 'quote':
        return 'border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic';
      case 'code':
        return 'bg-gray-100 dark:bg-gray-800 rounded p-2 font-mono text-sm';
      default:
        return '';
    }
  };

  return (
    <div className={`${className} ${getBlockClass()}`}>
      <EditorContent editor={editor} />
    </div>
  );
}

