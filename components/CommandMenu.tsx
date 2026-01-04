'use client';

import { Block } from '@/types';
import { 
  Type, 
  Heading1, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  CheckSquare, 
  ChevronRight, 
  Quote, 
  Code, 
  Minus 
} from 'lucide-react';

interface Command {
  id: string;
  label: string;
  icon: React.ReactNode;
  type: Block['type'];
  description: string;
}

const commands: Command[] = [
  {
    id: 'text',
    label: 'Text',
    icon: <Type className="w-4 h-4" />,
    type: 'paragraph',
    description: 'Just start writing with plain text.',
  },
  {
    id: 'heading1',
    label: 'Heading 1',
    icon: <Heading1 className="w-4 h-4" />,
    type: 'heading1',
    description: 'Big section heading.',
  },
  {
    id: 'heading2',
    label: 'Heading 2',
    icon: <Heading2 className="w-4 h-4" />,
    type: 'heading2',
    description: 'Medium section heading.',
  },
  {
    id: 'heading3',
    label: 'Heading 3',
    icon: <Heading3 className="w-4 h-4" />,
    type: 'heading3',
    description: 'Small section heading.',
  },
  {
    id: 'bulleted-list',
    label: 'Bulleted List',
    icon: <List className="w-4 h-4" />,
    type: 'bulleted-list',
    description: 'Create a simple bulleted list.',
  },
  {
    id: 'numbered-list',
    label: 'Numbered List',
    icon: <ListOrdered className="w-4 h-4" />,
    type: 'numbered-list',
    description: 'Create a list with numbering.',
  },
  {
    id: 'to-do',
    label: 'To-do',
    icon: <CheckSquare className="w-4 h-4" />,
    type: 'to-do',
    description: 'Track tasks with a to-do list.',
  },
  {
    id: 'quote',
    label: 'Quote',
    icon: <Quote className="w-4 h-4" />,
    type: 'quote',
    description: 'Capture a quote.',
  },
  {
    id: 'code',
    label: 'Code',
    icon: <Code className="w-4 h-4" />,
    type: 'code',
    description: 'Capture a code snippet.',
  },
  {
    id: 'divider',
    label: 'Divider',
    icon: <Minus className="w-4 h-4" />,
    type: 'divider',
    description: 'Visually divide blocks.',
  },
];

interface CommandMenuProps {
  onSelect: (command: Command) => void;
  onClose: () => void;
  searchQuery?: string;
  selectedIndex: number;
}

export default function CommandMenu({ 
  onSelect, 
  onClose, 
  searchQuery = '', 
  selectedIndex 
}: CommandMenuProps) {
  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="absolute z-50 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
      <div className="p-1">
        {filteredCommands.length === 0 ? (
          <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
            No commands found
          </div>
        ) : (
          filteredCommands.map((command, index) => (
            <button
              key={command.id}
              onClick={() => onSelect(command)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                index === selectedIndex
                  ? 'bg-gray-100 dark:bg-gray-700'
                  : ''
              }`}
            >
              <div className="flex-shrink-0 text-gray-600 dark:text-gray-400">
                {command.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {command.label}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {command.description}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export { commands };
export type { Command };

