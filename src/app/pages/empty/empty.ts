import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import '@lottiefiles/dotlottie-wc';

@Component({
  selector: 'app-empty',
  imports: [],
  templateUrl: './empty.html',
  styleUrl: './empty.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Empty {}
