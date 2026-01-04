'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPages } from '@/lib/store';
import Sidebar from '@/components/Sidebar';
import { FileText } from 'lucide-react';
import { Page } from '@/types';

export default function Home() {
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const loadedPages = getPages();
    setPages(loadedPages);
    
    if (loadedPages.length > 0) {
      router.push(`/page/${loadedPages[0].id}`);
    }
  }, [router]);

  if (!mounted) {
    return (
      <div className="flex h-screen bg-white dark:bg-gray-950">
        <Sidebar />
        <main className="flex-1 overflow-y-auto flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white dark:bg-gray-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-16 py-12">
          <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-100">
            Welcome to Notion Clone
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            A modern note-taking and documentation app built with Next.js, TypeScript, and Tiptap.
          </p>
          
          {pages.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No pages yet. Create your first page using the sidebar!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pages.map((page) => (
                <a
                  key={page.id}
                  href={`/page/${page.id}`}
                  className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {page.title || 'Untitled'}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(page.updatedAt).toLocaleDateString()}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
