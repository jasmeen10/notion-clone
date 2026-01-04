'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Page, Block } from '@/types';
import { getPage, updatePage, addBlock } from '@/lib/store';
import BlockEditor from '@/components/BlockEditor';
import Sidebar from '@/components/Sidebar';

export default function PageEditor() {
  const params = useParams();
  const pageId = params.id as string;
  const [page, setPage] = useState<Page | null>(null);
  const [title, setTitle] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const loadPage = () => {
      const loadedPage = getPage(pageId);
      if (loadedPage) {
        setPage(loadedPage);
        setTitle(loadedPage.title);
      }
    };
    
    loadPage();
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      loadPage();
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [pageId]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (page) {
      updatePage(page.id, { title: newTitle });
    }
  };

  const handleAddBlock = (afterBlockId: string) => {
    if (!page) return;

    const newBlock: Block = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'paragraph',
      content: '',
    };

    addBlock(page.id, afterBlockId, newBlock);
    // Reload page to get updated blocks
    const updatedPage = getPage(pageId);
    if (updatedPage) {
      setPage(updatedPage);
    }
  };

  if (!mounted) {
    return (
      <div className="flex h-screen bg-white dark:bg-gray-950">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="flex h-screen bg-white dark:bg-gray-950">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Page not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white dark:bg-gray-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-16 py-12">
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            className="w-full text-4xl font-bold bg-transparent border-none outline-none mb-8 text-gray-900 dark:text-gray-100 placeholder-gray-400"
            placeholder="Untitled"
          />
          <div className="space-y-1">
            {page.blocks.map((block, index) => (
              <BlockEditor
                key={block.id}
                block={block}
                pageId={page.id}
                onAddBlock={index === page.blocks.length - 1 ? handleAddBlock : undefined}
              />
            ))}
            {page.blocks.length === 0 && (
              <BlockEditor
                block={{
                  id: `${Date.now()}-1`,
                  type: 'paragraph',
                  content: '',
                }}
                pageId={page.id}
                onAddBlock={handleAddBlock}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

