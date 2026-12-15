import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { VoteOption } from '../vote-option/vote-option';
import { SplitBar } from '../split-bar/split-bar';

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
  username = input('');
  createdAt = input('');
  question = input('');
  optionA = input.required<AbOption>();
  optionB = input.required<AbOption>();
  myVote = model<'A' | 'B' | null>(null);
  percentA = input(0);
  totalVotes = input(0);

  percentB = computed(() => 100 - this.percentA());

  myPercent = computed(() => (this.myVote() === 'B' ? this.percentB() : this.percentA()));

  timeAgo = computed(() => {
    const minutes = Math.floor((Date.now() - new Date(this.createdAt()).getTime()) / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h ago`;
    return `${Math.floor(minutes / (60 * 24))}d ago`;
  });

  avatarUrl = computed(
  () => `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(this.username())}`
);
}
