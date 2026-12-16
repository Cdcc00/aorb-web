import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router);

  username = input<string | null>(null);

  isLoggedIn = input(false);

  avatarUrl = computed(
    () =>
      `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(this.username() ?? '')}`,
  );

  async logOut() {
    await this.auth.signOut();
    await this.router.navigateByUrl('/');
  }
}
