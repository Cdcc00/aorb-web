import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { NewOption, PostsApi } from '../../core/posts-api';
import { OptionInput } from '../../shared/ui/option-input/option-input';

@Component({
  selector: 'app-ask',
  imports: [OptionInput],
  templateUrl: './ask.html',
  styleUrl: './ask.scss',
})
export class Ask {
  private postsApi = inject(PostsApi);
  private router = inject(Router);

  question = signal('');
  submitting = signal(false);
  errorMessage = signal<string | null>(null);

  optionA = viewChild.required<OptionInput>('optionA');
  optionB = viewChild.required<OptionInput>('optionB');

  canPost = computed(
    () =>
      this.question().trim() !== '' &&
      this.optionA().isFilled() &&
      this.optionB().isFilled() &&
      !this.submitting(),
  );

  async onSubmit(event: Event) {
    event.preventDefault();
    if (!this.canPost()) return;

    this.submitting.set(true);
    this.errorMessage.set(null);

    try {
      const options = await Promise.all([
        this.toNewOption(this.optionA()),
        this.toNewOption(this.optionB()),
      ]);
      await firstValueFrom(this.postsApi.createPost({ title: this.question().trim(), options }));
      this.router.navigateByUrl('/');
    } catch (error) {
      this.errorMessage.set(messageFrom(error));
      this.submitting.set(false);
    }
  }

  private async toNewOption(option: OptionInput): Promise<NewOption> {
    const caption = option.caption().trim() || null;
    const file = option.imageFile();

    if (option.type() === 'photo' && file) {
      const imageUrl = await firstValueFrom(this.postsApi.uploadImage(file));
      return { label: option.letter(), imageUrl, text: null, caption };
    }
    return { label: option.letter(), imageUrl: null, text: option.text().trim(), caption };
  }
}

function messageFrom(error: unknown): string {
  if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error) {
    return error.error;
  }
  return 'Something went wrong. Please try again.';
}
