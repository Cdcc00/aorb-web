import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-split-bar',
  imports: [],
  templateUrl: './split-bar.html',
  styleUrl: './split-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class SplitBar {
  side = input<'A' | 'B'>('A');
  percent = input(50);
}