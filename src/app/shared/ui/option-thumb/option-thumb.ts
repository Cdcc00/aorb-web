import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AbOption } from '../ab-card/ab-card';

// Small square preview of one option (used in the Posts Table).
@Component({
  selector: 'app-option-thumb',
  imports: [],
  templateUrl: './option-thumb.html',
  styleUrl: './option-thumb.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionThumb {
  option = input.required<AbOption>(); // photo or text
  letter = input<'A' | 'B'>('A'); // shown when there is no photo
  selected = input(false); // true = this option is leading -> blue
}
