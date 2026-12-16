import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  email = signal('');
  password = signal('');
  submitting = signal(false);
  errorMessage = signal<string | null>(null);

  canSubmit = computed(
    () => this.email().trim() !== '' && this.password() !== '' && !this.submitting(),
  );

  async onSubmit(event: Event) {
    event.preventDefault();
    if (!this.canSubmit()) return;

    this.submitting.set(true);
    this.errorMessage.set(null);

    try {
      await this.auth.signIn(this.email().trim(), this.password());
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.errorMessage.set(friendlyMessage(error));
      this.submitting.set(false);
    }
  }

  async onGoogle() {
    this.errorMessage.set(null);
    try {
      await this.auth.signInWithGoogle();
    } catch (error) {
      this.errorMessage.set(friendlyMessage(error));
    }
  }
}

function friendlyMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  if (message === 'Invalid login credentials') return 'Wrong email or password.';
  if (message === 'Email not confirmed') return 'Please confirm your email first.';
  return message || 'Something went wrong. Please try again.';
}
