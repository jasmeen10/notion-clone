import { Page, Block } from '@/types';

const STORAGE_KEY = 'notion-clone-pages';

export const getPages = (): Page[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const defaultPage: Page = {
      id: '1',
      title: 'Welcome to Notion Clone',
      blocks: [
        {
          id: '1-1',
          type: 'heading1',
          content: 'Welcome to Notion Clone',
        },
        {
          id: '1-2',
          type: 'paragraph',
          content: 'This is a clone of Notion built with Next.js, TypeScript, and Tiptap. Start typing to edit this page!',
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    savePages([defaultPage]);
    return [defaultPage];
  }
  const pages = JSON.parse(stored);
  return pages.map((page: any) => ({
    ...page,
    createdAt: new Date(page.createdAt),
    updatedAt: new Date(page.updatedAt),
  }));
};

export const savePages = (pages: Page[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
};

export const getPage = (id: string): Page | null => {
  const pages = getPages();
  return pages.find((p) => p.id === id) || null;
};

export const updatePage = (id: string, updates: Partial<Page>): void => {
  const pages = getPages();
  const index = pages.findIndex((p) => p.id === id);
  if (index !== -1) {
    pages[index] = { ...pages[index], ...updates, updatedAt: new Date() };
    savePages(pages);
  }
};

export const createPage = (title: string = 'Untitled'): Page => {
  const pages = getPages();
  const newPage: Page = {
    id: Date.now().toString(),
    title,
    blocks: [
      {
        id: `${Date.now()}-1`,
        type: 'paragraph',
        content: '',
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  pages.push(newPage);
  savePages(pages);
  return newPage;
};

export const deletePage = (id: string): void => {
  const pages = getPages();
  const filtered = pages.filter((p) => p.id !== id);
  savePages(filtered);
};

export const updateBlock = (pageId: string, blockId: string, updates: Partial<Block>): void => {
  const page = getPage(pageId);
  if (!page) return;

  const updateBlockInArray = (blocks: Block[]): Block[] => {
    return blocks.map((block) => {
      if (block.id === blockId) {
        return { ...block, ...updates };
      }
      if (block.children) {
        return { ...block, children: updateBlockInArray(block.children) };
      }
      return block;
    });
  };

  page.blocks = updateBlockInArray(page.blocks);
  updatePage(pageId, { blocks: page.blocks });
};

export const addBlock = (pageId: string, afterBlockId: string, newBlock: Block): void => {
  const page = getPage(pageId);
  if (!page) return;

  const findAndInsert = (blocks: Block[]): Block[] => {
    const result: Block[] = [];
    let inserted = false;
    
    for (const block of blocks) {
      result.push(block);
      if (block.id === afterBlockId && !inserted) {
        result.push(newBlock);
        inserted = true;
      }
      if (block.children) {
        const lastIndex = result.length - 1;
        result[lastIndex] = {
          ...result[lastIndex],
          children: findAndInsert(block.children),
        };
      }
    }
    
    // If not found, append at the end
    if (!inserted && afterBlockId === 'end') {
      result.push(newBlock);
    }
    
    return result;
  };

  page.blocks = findAndInsert(page.blocks);
  updatePage(pageId, { blocks: page.blocks });
};

