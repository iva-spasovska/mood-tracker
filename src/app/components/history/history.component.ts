import { Component, inject, computed } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { MoodService } from '../../services/mood.service';
import { MoodEntry, MOOD_EMOJIS, MOOD_COLORS, TIPS } from '../../models/mood-entry.model';

const DAYS = ['Нед','Пон','Вто','Сре','Чет','Пет','Саб'];

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [AsyncPipe, DatePipe],
  template: `
    <div class="stats-row">
      <div class="stat">
        <div class="stat-num">{{ entries().length }}</div>
        <div class="stat-label">Записи</div>
      </div>
      <div class="stat">
        <div class="stat-num">{{ streak() }}</div>
        <div class="stat-label">Ден по ред</div>
      </div>
      <div class="stat">
        <div class="stat-num">{{ avgEmoji() }}</div>
        <div class="stat-label">Просек</div>
      </div>
    </div>

    <div class="chart-wrap">
      <div class="chart-label">Расположение — последни 7 дена</div>
      <div class="chart-inner">
        @for (day of weekData(); track day.label) {
          <div class="bar-col">
            <div class="bar" [style.height.px]="day.height" [style.background]="day.color"></div>
            <div class="bar-day">{{ day.label }}</div>
          </div>
        }
      </div>
    </div>

    @if (tip()) {
      <div class="tip-card">
        <div class="tip-label">💡 Совет за тебе</div>
        <div class="tip-text">{{ tip() }}</div>
      </div>
    }

    <div class="section-title">
      Записи <span class="count">{{ entries().length }}</span>
    </div>

    @if (entries().length === 0) {
      <div class="empty">
        <span class="empty-icon">🌱</span>
        Сè уште нема записи.<br>Запиши го своето прво расположение!
      </div>
    }

    @for (entry of entries().slice(0, 30); track entry.id) {
      <div class="entry">
        <div class="entry-emoji">{{ emoji(entry.mood) }}</div>
        <div class="entry-meta">
          <div class="entry-top">
            <span class="entry-mood-name" [style.color]="color(entry.mood)">{{ entry.moodName }}</span>
            <span class="entry-date">{{ entry.date | date:'EEE d MMM · HH:mm':'':'mk' }}</span>
          </div>
          <div class="entry-energy">
            Енергија:
            <div class="energy-dots">
              @for (d of [1,2,3,4,5]; track d) {
                <div class="dot" [class.filled]="d <= entry.energy"></div>
              }
            </div>
          </div>
          @if (entry.tags.length) {
            <div class="entry-tags">
              @for (tag of entry.tags; track tag) {
                <span class="entry-tag">{{ tag }}</span>
              }
            </div>
          }
          @if (entry.note) {
            <div class="entry-note">{{ entry.note }}</div>
          }
        </div>
      </div>
    }
  `,
})
export class HistoryComponent {
  private moodService = inject(MoodService);
  entries = toSignal(this.moodService.getEntries(), { initialValue: [] as MoodEntry[] });

  emoji(mood: number) { return MOOD_EMOJIS[mood]; }
  color(mood: number) { return MOOD_COLORS[mood]; }

  avgEmoji = computed(() => {
    const e = this.entries();
    if (!e.length) return '—';
    return MOOD_EMOJIS[Math.round(e.reduce((s, x) => s + x.mood, 0) / e.length)];
  });

  streak = computed(() => {
    const entries = this.entries();
    if (!entries.length) return 0;
    const today = new Date(); today.setHours(0,0,0,0);
    const dates = new Set(entries.map(e => { const d = new Date(e.date); d.setHours(0,0,0,0); return d.getTime(); }));
    let count = 0, check = new Date(today);
    while (dates.has(check.getTime())) { count++; check.setDate(check.getDate()-1); }
    return count;
  });

  weekData = computed(() => {
    const entries = this.entries();
    const today = new Date(); today.setHours(0,0,0,0);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today); d.setDate(d.getDate() - (6 - i));
      const day = entries.filter(e => { const ed = new Date(e.date); ed.setHours(0,0,0,0); return ed.getTime() === d.getTime(); });
      const avg = day.length ? day.reduce((s,x) => s+x.mood, 0)/day.length : 0;
      return { label: DAYS[d.getDay()], height: avg ? (avg/5)*70 : 4, color: avg ? MOOD_COLORS[Math.round(avg)] : 'rgba(255,255,255,0.06)' };
    });
  });

  tip = computed(() => {
    const e = this.entries();
    if (!e.length) return null;
    const tips = TIPS[e[0].mood];
    return tips[Math.floor(Math.random() * tips.length)];
  });
}
