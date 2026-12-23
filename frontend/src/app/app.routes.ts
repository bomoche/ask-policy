import { Routes } from '@angular/router';
import { AskPage } from './features/ask/ask-page/ask-page';
import { ComingSoon } from './features/coming-soon/coming-soon';

export const routes: Routes = [
  { path: '', component: AskPage },
  { path: 'policies', component: ComingSoon },
  { path: 'manage', component: ComingSoon },
  { path: '**', redirectTo: '' },
];
