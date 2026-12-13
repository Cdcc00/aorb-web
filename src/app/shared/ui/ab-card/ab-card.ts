import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { VoteOption } from '../vote-option/vote-option';
import { SplitBar } from '../split-bar/split-bar';

// every option has these 3 fields (a photo OR text, plus an optional caption).
export interface AbOption {
  imageUrl: string | null;
  text: string | null;
  caption: string | null;
}

@Component({
  selector: 'app-ab-card',
  imports: [VoteOption, SplitBar],
  templateUrl: './ab-card.html',
  styleUrl: './ab-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class AbCard {
  // From the page
  username = input('');
  createdAt = input(''); // ISO date from the API, e.g. '2026-12-12T18:00:00Z'
  question = input('');
  optionA = input.required<AbOption>();
  optionB = input.required<AbOption>();
  myVote = input<'A' | 'B' | null>(null); // null = not voted yet
  percentA = input(0);
  totalVotes = input(0);

  percentB = computed(() => 100 - this.percentA());

  myPercent = computed(() => (this.myVote() === 'B' ? this.percentB() : this.percentA()));

  // compute time
  timeAgo = computed(() => {
    const minutes = Math.floor((Date.now() - new Date(this.createdAt()).getTime()) / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h ago`;
    return `${Math.floor(minutes / (60 * 24))}d ago`;
  });

  // random profile
  avatarUrl = computed(
  () => `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(this.username())}`
);
}
