import { Component, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  username = input<string | null>(null);

  isLoggedIn = computed(() => this.username() !== null);

  avatarUrl = computed(
    () =>
      `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(this.username() ?? '')}`,
  );
}
