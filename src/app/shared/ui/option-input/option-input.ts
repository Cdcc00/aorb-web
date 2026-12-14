import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-option-input',
  imports: [],
  templateUrl: './option-input.html',
  styleUrl: './option-input.scss',
})
export class OptionInput {
  letter = input<'A' | 'B'>('A'); 
  type = signal<'photo' | 'text'>('photo'); 


  imageFile = signal<File | null>(null); 
  imageUrl = signal<string | null>(null); 


  text = signal(''); 
  caption = signal(''); 

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return; 

    this.removeImage(); 
    this.imageFile.set(file);
    this.imageUrl.set(URL.createObjectURL(file)); 
  }

  removeImage() {
    const url = this.imageUrl();
    if (url) URL.revokeObjectURL(url);
    this.imageFile.set(null);
    this.imageUrl.set(null);
  }
}
