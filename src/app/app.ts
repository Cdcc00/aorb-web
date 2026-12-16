import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Auth } from './core/auth';
import { Header } from './core/header/header';
import { LoginGate } from './core/login-gate';
import { LoginModal } from './shared/ui/login-modal/login-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, LoginModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  auth = inject(Auth);
  loginGate = inject(LoginGate);
}
