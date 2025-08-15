import { Injectable } from '@angular/core';

export interface BookContentPage {
  chapterTitle?: string;       // only on first page of a chapter
  text: string;                // placeholder text
  imageUrl?: string;           // optional image
}

@Injectable({ providedIn: 'root' })
export class BookService {
  // Minimal sample data so we can wire navigation
  private pages: BookContentPage[] = [
    {
      chapterTitle: 'Chapter 1 — Beginnings',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      imageUrl: 'https://picsum.photos/seed/pg1/800/400'
    },
    {
      text: 'More placeholder text for the story.',
      imageUrl: 'https://picsum.photos/seed/pg2/800/400'
    },
    {
      chapterTitle: 'Chapter 2 — The Road',
      text: 'Another page of sample content.',
      imageUrl: 'https://picsum.photos/seed/pg3/800/400'
    },
    {
      text: 'Yet more content to show next and previous.',
      imageUrl: 'https://picsum.photos/seed/pg4/800/400'
    }
  ];

  getPageCount(): number {
    return this.pages.length;
  }

  getPage(index: number): BookContentPage | null {
    return index >= 0 && index < this.pages.length ? this.pages[index] : null;
  }

  // For TOC: only pages with a chapter title
  getChapterLinks(): { index: number; title: string }[] {
    return this.pages
      .map((p, i) => (p.chapterTitle ? { index: i, title: p.chapterTitle } : null))
      .filter((x): x is { index: number; title: string } => !!x);
  }
}