import { Component } from '@angular/core';
import { Tool } from '../../models/tool';
import { ToolCard } from '../../shared/tool-card/tool-card';

@Component({
  imports: [ToolCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

readonly tools: Tool[] = [
  { title: 'Photo Resize', desc: 'Get your photo under a set KB', route: '/photo-resize', ready: true, color: 'bg-blue-600', icon: 'M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4' },
  { title: 'JPG to PDF', desc: 'Turn photos into one PDF', route: '/jpg-to-pdf', ready: false, color: 'bg-amber-500', icon: 'M6 3h8l5 5v13H6z M14 3v5h5' },
  { title: 'Merge PDF', desc: 'Join PDF files into one', route: '/merge', ready: false, color: 'bg-rose-500', icon: 'M4 3h9v12H4z M11 9h9v12h-9z' },
  { title: 'Split PDF', desc: 'Take pages out of a PDF', route: '/split', ready: false, color: 'bg-orange-500', icon: 'M4 4h6v16H4z M14 4h6v16h-6z' },
  { title: 'Compress PDF', desc: 'Make a PDF smaller', route: '/compress', ready: false, color: 'bg-emerald-600', icon: 'M12 3v6 M9 6l3 3 3-3 M12 21v-6 M9 18l3-3 3 3 M4 12h16' },
  { title: 'PDF to JPG', desc: 'Save pages as images', route: '/pdf-to-jpg', ready: false, color: 'bg-yellow-600', icon: 'M5 5h14v14H5z M5 15l4-4 6 6' },
  { title: 'Word to PDF', desc: 'Convert DOC files', route: '/word-to-pdf', ready: false, color: 'bg-sky-600', icon: 'M5 4h14v16H5z M8 9l2 7 2-5 2 5 2-7' },
  { title: 'Rotate PDF', desc: 'Turn pages around', route: '/rotate', ready: false, color: 'bg-violet-600', icon: 'M20 12a8 8 0 1 1-3-6 M20 3v5h-5' },
  { title: 'Watermark', desc: 'Add text on every page', route: '/watermark', ready: false, color: 'bg-pink-600', icon: 'M12 3l6 8a7 7 0 1 1-12 0z' },
  { title: 'Page Numbers', desc: 'Number every page', route: '/page-numbers', ready: false, color: 'bg-teal-600', icon: 'M9 4L7 20 M17 4l-2 16 M4 9h16 M3 15h16' },
];

readonly comingSoon = ['PDF to Word', 'OCR PDF', 'Sign PDF', 'Protect PDF', 'Unlock PDF', 'Edit PDF'];
}
