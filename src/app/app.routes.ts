import { Routes } from '@angular/router';
import { Feed } from './pages/feed/feed';
import { DesignSystem } from './pages/design-system/design-system';
import { Ask } from './pages/ask/ask';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { requireLogin } from './core/login-gate';
import { MyPosts } from './pages/my-posts/my-posts';
import { Empty } from './pages/empty/empty';

export const routes: Routes = [
  { path: '', component: Feed },
  { path: 'designsystem', component: DesignSystem },
  { path: 'ask', component: Ask, canActivate: [requireLogin] },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'myposts', component: MyPosts, canActivate: [requireLogin] },
  { path: '**', component: Empty },
];
