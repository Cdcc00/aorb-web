import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SplitBar } from './shared/ui/split-bar/split-bar';
import { VoteOption } from './shared/ui/vote-option/vote-option';
import { AbCard } from './shared/ui/ab-card/ab-card';
import { PostRow, PostsTable } from './shared/ui/posts-table/posts-table';
import { Header } from './core/header/header';

/** Root component: the app shell that every page renders inside. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplitBar, VoteOption, AbCard, PostsTable, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Test page only: lets the toggle switch card 2 between not voted, A and B.
  testVote = signal<'A' | 'B' | null>('A');

  // Test page only: fake "my posts" for the Posts Table. Later this comes from GET /posts/mine.
  testPosts: PostRow[] = [
    {
      id: 1,
      question: 'Which jacket should I buy for fall?',
      optionA: { imageUrl: 'https://picsum.photos/seed/jacket-a/200', text: null, caption: null },
      optionB: { imageUrl: 'https://picsum.photos/seed/jacket-b/200', text: null, caption: null },
      percentA: 62,
      totalVotes: 128,
      createdAt: '2026-12-11T10:00:00Z',
    },
    {
      id: 2,
      question: 'Which logo feels more trustworthy?',
      optionA: { imageUrl: 'https://picsum.photos/seed/logo/200', text: null, caption: 'New logo' },
      optionB: { imageUrl: null, text: 'Keep the logo I have now', caption: 'Current' },
      percentA: 39,
      totalVotes: 54,
      createdAt: '2026-12-10T09:00:00Z',
    },
    {
      id: 3,
      question: 'Should I take the job offer in another city, or stay where my friends are?',
      optionA: { imageUrl: null, text: 'Take the job', caption: null },
      optionB: { imageUrl: null, text: 'Stay', caption: null },
      percentA: 50,
      totalVotes: 7,
      createdAt: '2026-12-13T08:30:00Z',
    },
  ];
}
