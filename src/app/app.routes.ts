import { Routes } from '@angular/router';
import { Feed } from './pages/feed/feed';
import { DesignSystem } from './pages/design-system/design-system';

export const routes: Routes = [
  { path: '', component: Feed },
  { path: 'designsystem', component: DesignSystem },
];