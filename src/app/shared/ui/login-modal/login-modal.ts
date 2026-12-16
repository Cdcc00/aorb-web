import { Component, ElementRef, effect, input, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-modal',
  imports: [RouterLink],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.scss',
})

export class LoginModal {
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  isOpen = input(false);
  closed = output();

  constructor() {
    effect(() => {
      if (this.isOpen()) this.open();
      else this.close();
    });
  }

  open() {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
  }

  close() {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) dialog.close();
  }
}
