import { Routes } from '@angular/router';
import { Feed } from './pages/feed/feed';
import { DesignSystem } from './pages/design-system/design-system';
import { Ask } from './pages/ask/ask';

export const routes: Routes = [
  { path: '', component: Feed },
  { path: 'designsystem', component: DesignSystem },
  { path: 'ask', component: Ask },
];