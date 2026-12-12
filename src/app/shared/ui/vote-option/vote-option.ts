import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-vote-option',
  imports: [],
  templateUrl: './vote-option.html',
  styleUrl: './vote-option.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class VoteOption {
  label = input<'A' | 'B'>('A');
  imageUrl = input<string | null>(null);
  text = input<string | null>(null);
  caption = input<string | null>(null);
  percent = input<number | null>(null);
  picked = input(false);
}
