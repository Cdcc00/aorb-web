import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/auth';

const USERNAME_PATTERN = /^[A-Za-z0-9_.]{3,30}$/;
const MIN_PASSWORD_LENGTH = 6;

@Component({
  selector: 'app-signup',
  imports: [RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  private auth = inject(Auth);
  private router = inject(Router);

  username = signal('');
  email = signal('');
  password = signal('');
  submitting = signal(false);
  errorMessage = signal<string | null>(null);

  canSubmit = computed(
    () =>
      this.username().trim() !== '' &&
      this.email().trim() !== '' &&
      this.password() !== '' &&
      !this.submitting(),
  );

  async onSubmit(event: Event) {
    event.preventDefault();
    if (!this.canSubmit()) return;

    const username = this.username().trim();
    if (!USERNAME_PATTERN.test(username)) {
      this.errorMessage.set('Username must be 3–30 letters, numbers, _ or .');
      return;
    }
    if (this.password().length < MIN_PASSWORD_LENGTH) {
      this.errorMessage.set(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    try {
      if (this.auth.isLoggedIn()) {
        await this.auth.saveUsername(username);
      } else {
        await this.auth.signUp(this.email().trim(), this.password(), username);
      }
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
  if (message === 'User already registered') return 'That email already has an account. Try logging in.';
  return message || 'Something went wrong. Please try again.';
}
