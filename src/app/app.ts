import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SplitBar } from './shared/ui/split-bar/split-bar';

/** Root component: the app shell that every page renders inside. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplitBar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
