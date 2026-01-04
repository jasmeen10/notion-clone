export interface Block {
  id: string;
  type: 'paragraph' | 'heading1' | 'heading2' | 'heading3' | 'bulleted-list' | 'numbered-list' | 'to-do' | 'toggle' | 'quote' | 'code' | 'divider';
  content: string;
  children?: Block[];
  checked?: boolean;
}

export interface Page {
  id: string;
  title: string;
  icon?: string;
  blocks: Block[];
  createdAt: Date;
  updatedAt: Date;
  parentId?: string;
}

