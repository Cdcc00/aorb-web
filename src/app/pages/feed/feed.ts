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

  private latestVote = new Map<number, number>();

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

  onVote(postId: number, choice: 'A' | 'B' | null) {
    const before = this.posts().find((post) => post.id === postId);
    if (!choice || !before || before.myVote === choice) return;

    const voteNumber = (this.latestVote.get(postId) ?? 0) + 1;
    this.latestVote.set(postId, voteNumber);
    const isLatest = () => this.latestVote.get(postId) === voteNumber;

    this.replacePost(withVote(before, choice));

    this.postsApi.vote(postId, choice).subscribe({
      next: (updated) => {
        if (isLatest()) this.replacePost(updated);
      },
      error: () => {
        if (isLatest()) this.replacePost(before);
      },
    });
  }

  private replacePost(next: FeedPost) {
    this.posts.update((list) => list.map((post) => (post.id === next.id ? next : post)));
  }
}

function withVote(post: FeedPost, choice: 'A' | 'B'): FeedPost {
  let votesA = Math.round((post.percentA / 100) * post.totalVotes);
  let total = post.totalVotes;

  if (post.myVote === null) total += 1;
  if (post.myVote === 'A') votesA -= 1;
  if (choice === 'A') votesA += 1;

  return {
    ...post,
    myVote: choice,
    totalVotes: total,
    percentA: Math.round((votesA / total) * 100),
  };
}
