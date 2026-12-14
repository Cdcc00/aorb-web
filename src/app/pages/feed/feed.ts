import { Component, inject, signal } from '@angular/core';
import { AbCard } from '../../shared/ui/ab-card/ab-card';
import { FeedPost, PostsApi } from '../../core/posts-api';

@Component({
  selector: 'app-feed',
  imports: [AbCard],
  templateUrl: './feed.html',
  styleUrl: './feed.scss',
})

export class Feed {
  private postsApi = inject(PostsApi);

  posts = signal<FeedPost[]>([]);
  loading = signal(true);
  error = signal(false);

  constructor() {
    this.postsApi.getPosts().subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
