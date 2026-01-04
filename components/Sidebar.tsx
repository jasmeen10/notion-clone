'use client';

import { useState, useEffect } from 'react';
import { FileText, Plus, Menu, X } from 'lucide-react';
import { Page } from '@/types';
import { getPages, createPage, deletePage } from '@/lib/store';
import { format } from 'date-fns';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const [pages, setPages] = useState<Page[]>([]);
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setPages(getPages());
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      setPages(getPages());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleCreatePage = () => {
    const newPage = createPage('Untitled');
    setPages(getPages());
    window.location.href = `/page/${newPage.id}`;
  };

  const handleDeletePage = (e: React.MouseEvent, pageId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this page?')) {
      deletePage(pageId);
      setPages(getPages());
      if (pathname === `/page/${pageId}`) {
        window.location.href = '/';
      }
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 lg:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-gray-900 dark:bg-white flex items-center justify-center">
                <span className="text-white dark:text-gray-900 font-bold text-sm">N</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-gray-100">Notion Clone</span>
            </div>
            <button
              onClick={handleCreatePage}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Plus size={16} />
              <span className="text-sm">New Page</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <div className="px-2 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Pages
            </div>
            <div className="space-y-1">
              {pages.map((page) => (
                <Link
                  key={page.id}
                  href={`/page/${page.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg group hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                    pathname === `/page/${page.id}` ? 'bg-gray-100 dark:bg-gray-800' : ''
                  }`}
                >
                  <FileText size={16} className="text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-900 dark:text-gray-100 truncate">
                      {page.title || 'Untitled'}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {format(page.updatedAt, 'MMM d, yyyy')}
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDeletePage(e, page.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-opacity"
                  >
                    <X size={14} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>
      
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

