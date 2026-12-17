import {
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { AbCard } from '../../shared/ui/ab-card/ab-card';
import { Auth } from '../../core/auth';
import { FeedPost, PostsApi } from '../../core/posts-api';
import { previewState } from '../../core/preview-state';
import { SkeletonCard } from '../../shared/ui/skeleton-card/skeleton-card';
import '@lottiefiles/dotlottie-wc';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feed',
  imports: [AbCard, SkeletonCard, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './feed.html',
  styleUrl: './feed.scss',
})
export class Feed {
  private postsApi = inject(PostsApi);
  private auth = inject(Auth);
  private loadNumber = 0;

  posts = signal<FeedPost[]>([]);
  loading = signal(true);
  error = signal(false);
  visibleCount = signal(5);
  visiblePosts = computed(() => this.posts().slice(0, this.visibleCount()));
  sentinel = viewChild<ElementRef<HTMLElement>>('sentinel');

  private latestVote = new Map<number, number>();

  constructor() {
    effect(() => {
      this.auth.session()?.user.id;
      untracked(() => this.loadPosts());
    });

    effect((onCleanup) => {
      const el = this.sentinel()?.nativeElement;
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) this.showMore();
        },
        { rootMargin: '400px' },
      );
      observer.observe(el);
      onCleanup(() => observer.disconnect());
    });
  }

  loadPosts() {
    const preview = previewState();
    if (preview) {
      this.posts.set([]);
      this.loading.set(preview === 'loading');
      this.error.set(preview === 'error');
      return;
    }

    const loadNumber = ++this.loadNumber;
    const isLatest = () => loadNumber === this.loadNumber;

    this.loading.set(true);
    this.error.set(false);

    this.postsApi.getPosts().subscribe({
      next: (posts) => {
        if (!isLatest()) return;
        this.posts.set(posts);
        this.loading.set(false);
      },
      error: () => {
        if (!isLatest()) return;
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  showMore() {
    this.visibleCount.update((count) => count + 5);
  }

  onVote(postId: number, choice: 'A' | 'B' | null) {
    const before = this.posts().find((post) => post.id === postId);
    if (!before || before.myVote === choice) return;

    const voteNumber = (this.latestVote.get(postId) ?? 0) + 1;
    this.latestVote.set(postId, voteNumber);
    const isLatest = () => this.latestVote.get(postId) === voteNumber;

    this.replacePost(withVote(before, choice));

    const request = choice ? this.postsApi.vote(postId, choice) : this.postsApi.unvote(postId);

    request.subscribe({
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

function withVote(post: FeedPost, choice: 'A' | 'B' | null): FeedPost {
  let votesA = Math.round((post.percentA / 100) * post.totalVotes);
  let total = post.totalVotes;

  if (post.myVote !== null) total -= 1;
  if (choice !== null) total += 1;
  if (post.myVote === 'A') votesA -= 1;
  if (choice === 'A') votesA += 1;

  return {
    ...post,
    myVote: choice,
    totalVotes: total,
    percentA: total > 0 ? Math.round((votesA / total) * 100) : 0,
  };
}
