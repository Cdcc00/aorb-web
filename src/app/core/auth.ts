import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Session, createClient } from '@supabase/supabase-js';
import { firstValueFrom } from 'rxjs';
import { API_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './config';

interface Profile {
  id: string;
  username: string | null;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);
  private supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

  session = signal<Session | null>(null);
  username = signal<string | null>(null);
  ready = signal(false);

  token = computed(() => this.session()?.access_token ?? null);
  isLoggedIn = computed(() => this.session() !== null);
  needsUsername = computed(() => this.isLoggedIn() && this.ready() && this.username() === null);

  constructor() {
    this.supabase.auth.onAuthStateChange((_event, session) => {
      const userChanged = session?.user.id !== this.session()?.user.id;
      this.session.set(session);
      if (!session) {
        this.username.set(null);
        this.ready.set(true);
      } else if (userChanged || !this.ready()) {
        this.ready.set(false);
        setTimeout(() => this.loadProfile());
      }
    });
  }

  async signUp(email: string, password: string, username: string) {
    const { data, error } = await this.supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    if (!data.session) {
      throw new Error('Check your email to confirm your account, then log in.');
    }
    this.session.set(data.session);
    await this.saveUsername(username);
  }

  async signIn(email: string, password: string) {
    const { error } = await this.supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }

  async signInWithGoogle() {
    const { error } = await this.supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) throw new Error(error.message);
  }

  async saveUsername(username: string) {
    try {
      const profile = await firstValueFrom(
        this.http.put<Profile>(`${API_URL}/users/me`, { username }, { headers: this.headers() }),
      );
      this.username.set(profile.username);
    } catch (error) {
      throw new Error(messageFrom(error));
    }
  }

  async signOut() {
    await this.supabase.auth.signOut();
  }

  private async loadProfile() {
    try {
      const profile = await firstValueFrom(
        this.http.get<Profile>(`${API_URL}/users/me`, { headers: this.headers() }),
      );
      this.username.set(profile.username);
    } catch {
      this.username.set(null);
    } finally {
      this.ready.set(true);
    }
  }

  private headers() {
    return new HttpHeaders({ Authorization: `Bearer ${this.token()}` });
  }
}

function messageFrom(error: unknown): string {
  if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error) {
    return error.error;
  }
  return 'Something went wrong. Please try again.';
}
