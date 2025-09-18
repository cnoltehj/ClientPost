import { Component, OnInit } from '@angular/core';
import { ApiService, Post, PaginatedPosts } from '../../services/api.service';
import { BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css']
})
export class PostListComponent implements OnInit {
  private page$ = new BehaviorSubject<number>(1);
  private pageSize$ = new BehaviorSubject<number>(10);
  private search$ = new BehaviorSubject<string>('');

  posts$ = combineLatest([this.page$, this.pageSize$, this.search$.pipe(
    debounceTime(300),
    distinctUntilChanged()
  )]).pipe(
    switchMap(([page, pageSize, search]) =>
      this.api.getPosts(page, pageSize, search)
    )
  );

  currentPage = 1;
  totalPages$ = this.posts$.pipe(
    map((res: PaginatedPosts) => Math.ceil(res.total / this.pageSize$.value))
  );

  constructor(private api: ApiService) {}

  ngOnInit(): void {}

  onSearch(term: string) {
    this.search$.next(term);
    this.page$.next(1); 
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.page$.next(page);
  }

  onPageSizeChangeEvent(event: Event) {
    const target = event.target as HTMLSelectElement;
    const size = Number(target.value);
    this.pageSize$.next(size);
    this.page$.next(1); 
  }
}
