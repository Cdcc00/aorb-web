import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SplitBar } from './shared/ui/split-bar/split-bar';
import { VoteOption } from './shared/ui/vote-option/vote-option';
import { AbCard } from './shared/ui/ab-card/ab-card';

/** Root component: the app shell that every page renders inside. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplitBar, VoteOption, AbCard],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Test page only: lets the toggle switch card 2 between not voted, A and B.
  testVote = signal<'A' | 'B' | null>('A');
}
