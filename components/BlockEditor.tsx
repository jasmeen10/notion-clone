'use client';

import { useState, useRef, useEffect } from 'react';
import { Block } from '@/types';
import RichTextEditor from './RichTextEditor';
import CommandMenu, { Command, commands } from './CommandMenu';
import { updateBlock } from '@/lib/store';

interface BlockEditorProps {
  block: Block;
  pageId: string;
  onAddBlock?: (afterBlockId: string) => void;
}

export default function BlockEditor({ block, pageId, onAddBlock }: BlockEditorProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showCommandMenu, setShowCommandMenu] = useState(false);
  const [commandSearchQuery, setCommandSearchQuery] = useState('');
  const [selectedCommandIndex, setSelectedCommandIndex] = useState(0);
  const blockRef = useRef<HTMLDivElement>(null);
  const menuPositionRef = useRef<{ top: number; left: number } | null>(null);

  const handleUpdate = (content: string) => {
    updateBlock(pageId, block.id, { content });
  };

  const handleSlashCommand = (query: string) => {
    if (!query || query.trim() === '') {
      // User deleted the "/" or moved cursor away
      if (showCommandMenu) {
        setShowCommandMenu(false);
        setCommandSearchQuery('');
      }
      return;
    }
    
    if (!showCommandMenu) {
      setShowCommandMenu(true);
      updateMenuPosition();
    }
    setCommandSearchQuery(query);
    setSelectedCommandIndex(0);
  };

  const updateMenuPosition = () => {
    // Position menu below the block
    if (blockRef.current) {
      const rect = blockRef.current.getBoundingClientRect();
      menuPositionRef.current = {
        top: rect.bottom + 4,
        left: rect.left,
      };
    }
  };

  const handleCommandSelect = (command: Command) => {
    // Get current content and remove the "/" command text
    const currentContent = block.content;
    // Remove any "/" and text after it from the beginning
    const cleanedContent = currentContent.replace(/^<p[^>]*>\/[^<]*<\/p>/, '<p></p>').replace(/^<p[^>]*>\/[^<]*/, '<p>');
    
    // Update block type and clear the command text
    updateBlock(pageId, block.id, { 
      type: command.type,
      content: cleanedContent || '<p></p>'
    });
    
    setShowCommandMenu(false);
    setCommandSearchQuery('');
  };

  const getFilteredCommands = (): Command[] => {
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(commandSearchQuery.toLowerCase()) ||
      cmd.description.toLowerCase().includes(commandSearchQuery.toLowerCase())
    );
  };

  const handleCommandMenuKeyDown = (event: KeyboardEvent): boolean => {
    if (!showCommandMenu) return false;
    
    const filteredCommands = getFilteredCommands();
    
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedCommandIndex((prev) => Math.min(prev + 1, filteredCommands.length - 1));
      return true;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedCommandIndex((prev) => Math.max(prev - 1, 0));
      return true;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (filteredCommands[selectedCommandIndex]) {
        handleCommandSelect(filteredCommands[selectedCommandIndex]);
      }
      return true;
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setShowCommandMenu(false);
      setCommandSearchQuery('');
      return true;
    }
    
    return false;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !showCommandMenu) {
      e.preventDefault();
      if (onAddBlock) {
        onAddBlock(block.id);
      }
    }
  };


  useEffect(() => {
    if (showCommandMenu) {
      updateMenuPosition();
    }
  }, [showCommandMenu]);

  const getPlaceholder = () => {
    switch (block.type) {
      case 'heading1':
        return 'Heading 1';
      case 'heading2':
        return 'Heading 2';
      case 'heading3':
        return 'Heading 3';
      case 'quote':
        return 'Quote';
      case 'code':
        return 'Code';
      default:
        return 'Type "/" for commands';
    }
  };

  return (
    <div
      ref={blockRef}
      className="group relative py-1 px-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded transition-colors"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
    >
      <RichTextEditor
        block={block}
        onUpdate={handleUpdate}
        onSlashCommand={handleSlashCommand}
        onCommandMenuKeyDown={handleCommandMenuKeyDown}
        placeholder={getPlaceholder()}
      />
      {showCommandMenu && menuPositionRef.current && (
        <div
          className="absolute z-50"
          style={{
            top: `${menuPositionRef.current.top}px`,
            left: `${menuPositionRef.current.left}px`,
          }}
        >
          <CommandMenu
            onSelect={handleCommandSelect}
            onClose={() => {
              setShowCommandMenu(false);
              setCommandSearchQuery('');
            }}
            searchQuery={commandSearchQuery}
            selectedIndex={selectedCommandIndex}
          />
        </div>
      )}
    </div>
  );
}

