import { Routes } from '@angular/router';
import { LogComponent } from './components/log/log.component';
import { HistoryComponent } from './components/history/history.component';

export const routes: Routes = [
  { path: '', redirectTo: 'log', pathMatch: 'full' },
  { path: 'log', component: LogComponent },
  { path: 'history', component: HistoryComponent },
];
