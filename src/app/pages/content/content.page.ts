import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { BookService, BookContentPage } from '../../services/book.service';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule],
  templateUrl: './content.page.html',
  styleUrls: ['./content.page.scss'],
})
export class ContentPage {
  index = 0;
  pageNumber = 1;          // content pages start at 1
  pageCount = 0;
  page: BookContentPage | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private book: BookService
  ) {}

  ngOnInit() {
    this.pageCount = this.book.getPageCount();
    this.route.params.subscribe(params => {
      this.index = Number(params['index'] ?? 0);
      if (isNaN(this.index)) this.index = 0;
      this.pageNumber = this.index + 1;
      this.page = this.book.getPage(this.index);
    });
  }

  hasPrev() { return this.index > 0; }
  hasNext() { return this.index < this.pageCount - 1; }

  goPrev() {
    if (this.hasPrev()) this.router.navigate(['/content', this.index - 1]);
  }
  goNext() {
    if (this.hasNext()) this.router.navigate(['/content', this.index + 1]);
  }
}