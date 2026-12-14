import { Component, computed, input, model } from '@angular/core';

export interface SegmentOption<T extends string = string> {
  value: T;
  label: string;
}

@Component({
  selector: 'app-segmented-control',
  imports: [],
  templateUrl: './segmented-control.html',
  styleUrl: './segmented-control.scss',
})
export class SegmentedControl<T extends string> {
  options = input.required<SegmentOption<T>[]>();
  name = input.required<string>();
  label = input('');
  value = model.required<T>();

  selectedIndex = computed(() => this.options().findIndex((option) => option.value === this.value()));
}
