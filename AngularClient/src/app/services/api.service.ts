import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Post {
  id?: number;
  title: string;
  body: string;
  userId?: number;
}

export interface PaginatedPosts {
  data: Post[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}

  getPosts(page: number = 1, limit: number = 10, search: string = ''): Observable<PaginatedPosts> {
    let params = new HttpParams()
      .set('_page', page)
      .set('_limit', limit);

    return this.http.get<Post[]>(this.BASE_URL, { params, observe: 'response' }).pipe(
      map((res: HttpResponse<Post[]>) => {
        let posts = res.body || [];
        const total = Number(res.headers.get('X-Total-Count')) || posts.length;

        if (search.trim()) {
          posts = posts.filter(
            p =>
              p.title.toLowerCase().includes(search.toLowerCase()) ||
              p.body.toLowerCase().includes(search.toLowerCase())
          );
        }

        return { data: posts, total };
      })
    );
  }
}
