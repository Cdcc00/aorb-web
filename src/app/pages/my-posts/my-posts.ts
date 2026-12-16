import { CUSTOM_ELEMENTS_SCHEMA, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import '@lottiefiles/dotlottie-wc';
import { FeedPost, PostsApi } from '../../core/posts-api';
import { previewState } from '../../core/preview-state';
import { PostsTable } from '../../shared/ui/posts-table/posts-table';

@Component({
  selector: 'app-my-posts',
  imports: [PostsTable, RouterLink],
  templateUrl: './my-posts.html',
  styleUrl: './my-posts.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MyPosts {
  private postsApi = inject(PostsApi);

  posts = signal<FeedPost[]>([]);
  loading = signal(true);
  error = signal(false);

  constructor() {
    this.loadPosts();
  }

  loadPosts() {
    const preview = previewState();
    if (preview) {
      this.posts.set([]);
      this.loading.set(preview === 'loading');
      this.error.set(preview === 'error');
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    this.postsApi.getMyPosts().subscribe({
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

  onDelete(postId: number) {
    const before = this.posts();
    this.posts.set(before.filter((item) => item.id !== postId));

    this.postsApi.deletePost(postId).subscribe({
      error: () => {
        this.posts.set(before);
        alert("Couldn't delete the post. Please try again.");
      },
    });
  }
}
