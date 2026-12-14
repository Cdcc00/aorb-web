import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AbOption } from '../ab-card/ab-card';

@Component({
  selector: 'app-option-thumb',
  imports: [],
  templateUrl: './option-thumb.html',
  styleUrl: './option-thumb.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionThumb {
  option = input.required<AbOption>();
  letter = input<'A' | 'B'>('A');
  selected = input(false);
}
