import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <header>
        <div class="logo">Мое<span>Расположение</span></div>
        <div class="subtitle">Дневник на добросостојба за млади</div>
      </header>

      <nav class="tabs">
        <a routerLink="/log" routerLinkActive="active">📝 Денес</a>
        <a routerLink="/history" routerLinkActive="active">📊 Историја</a>
      </nav>

      <router-outlet />
    </div>
  `,
})
export class AppComponent {}
