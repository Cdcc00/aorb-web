import { Component, computed, input, signal } from '@angular/core';
import { AbOption } from '../ab-card/ab-card';
import { SplitBar } from '../split-bar/split-bar';
import { OptionThumb } from '../option-thumb/option-thumb';


export interface PostRow {
  id: number; 
  question: string;
  optionA: AbOption; 
  optionB: AbOption;
  percentA: number;
  totalVotes: number;
  createdAt: string;
}

@Component({
  selector: 'app-posts-table',
  imports: [SplitBar,OptionThumb],
  templateUrl: './posts-table.html',
  styleUrl: './posts-table.scss',
})


export class PostsTable {
  posts = input<PostRow[]>([]);

  // --- sorting ---

  sortKey = signal<'posted' | 'votes'>('posted');
  sortDesc = signal(true);

  sortBy(key: 'posted' | 'votes') {
    if (this.sortKey() === key) {
      this.sortDesc.set(!this.sortDesc());
    } else {
      this.sortKey.set(key);
      this.sortDesc.set(true);
    }
  }
  sortedPosts = computed(() => {
    const key = this.sortKey();
    const direction = this.sortDesc() ? -1 : 1;
    const valueOf = (post: PostRow) =>
      key === 'votes' ? post.totalVotes : new Date(post.createdAt).getTime();

    return [...this.posts()].sort((a, b) => (valueOf(a) - valueOf(b)) * direction);
  });


  // --- votes ---
  // 128 -> "128", 12345 -> "12K", 1234567 -> "1.2M" (keeps the Votes column short)
  private compactNumber = new Intl.NumberFormat('en', { notation: 'compact' });

  formatVotes(votes: number) {
    return this.compactNumber.format(votes);
  }

  // --- time ---

  timeAgo(createdAt: string) {
    const minutes = Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return minutes === 1 ? '1 minute ago' : `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return days === 1 ? '1 day ago' : `${days} days ago`;
  }
}
