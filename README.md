# Notion Clone

A modern note-taking and documentation application built with Next.js, TypeScript, Tailwind CSS, and Tiptap.

## Features

- 📝 **Rich Text Editing** - Powered by Tiptap with support for headings, lists, quotes, code blocks, and more
- 📄 **Page Management** - Create, edit, and delete pages with a clean sidebar navigation
- 💾 **Local Storage** - All data is persisted in your browser's local storage
- 🎨 **Modern UI** - Clean, Notion-inspired interface with dark mode support
- ⚡ **Fast & Responsive** - Built with Next.js 16 for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Tiptap** - Rich text editor framework
- **Lucide React** - Icon library
- **date-fns** - Date formatting utilities

## Project Structure

```
notion-clone/
├── app/
│   ├── page.tsx          # Home page
│   ├── page/[id]/        # Dynamic page editor route
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Sidebar.tsx       # Sidebar navigation
│   ├── RichTextEditor.tsx # Tiptap editor component
│   └── BlockEditor.tsx   # Block wrapper component
├── lib/
│   └── store.ts          # Local storage management
└── types/
    └── index.ts          # TypeScript type definitions
```

## Features in Detail

### Rich Text Editor
- Headings (H1, H2, H3)
- Paragraphs
- Bold, italic, underline
- Lists (bulleted, numbered)
- Blockquotes
- Code blocks
- Links

### Page Management
- Create new pages
- Edit page titles
- Delete pages
- Navigate between pages
- Automatic saving to local storage

## Future Enhancements

- [ ] Command menu ("/" slash commands)
- [ ] Database/table views
- [ ] Nested pages
- [ ] Real-time collaboration
- [ ] Export to Markdown/PDF
- [ ] Search functionality
- [ ] Tags and categories
- [ ] Templates

## License

MIT
