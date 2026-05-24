import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MoodService } from '../../services/mood.service';
import { MOOD_NAMES } from '../../models/mood-entry.model';

const MOODS = [
  { value: 5, emoji: '😄', label: 'Одлично' },
  { value: 4, emoji: '🙂', label: 'Добро' },
  { value: 3, emoji: '😐', label: 'Океј' },
  { value: 2, emoji: '😔', label: 'Лошо' },
  { value: 1, emoji: '😢', label: 'Тешко' },
];

const ALL_TAGS = ['😰 Стрес','📚 Училиште','👫 Пријатели','🏃 Спорт','😴 Слабо спиење','📱 Социјални мрежи','👨‍👩‍👧 Семејство','💭 Анксиозност','🎵 Музика','🌿 Природа'];

@Component({
  selector: 'app-log',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <div class="card-title">Како се чувствуваш? <small>Избери расположение за денес</small></div>
      <div class="moods">
        @for (m of moodOptions; track m.value) {
          <button class="mood-btn" [class.selected]="selectedMood === m.value" (click)="selectedMood = m.value">
            <span class="mood-emoji">{{ m.emoji }}</span>
            <span class="mood-label">{{ m.label }}</span>
          </button>
        }
      </div>
    </div>

    <div class="card">
      <div class="card-title">Ниво на енергија <small>Колку енергија имаш денес?</small></div>
      <div class="slider-row">
        <div class="slider-labels"><span>Исцрпен/а</span><span>Полн/а со енергија</span></div>
        <input type="range" min="1" max="5" [(ngModel)]="energy">
      </div>
    </div>

    <div class="card">
      <div class="card-title">Што те засегна денес? <small>Избери сè што се однесува</small></div>
      <div class="tags">
        @for (tag of allTags; track tag) {
          <button class="tag-btn" [class.selected]="selectedTags.has(tag)" (click)="toggleTag(tag)">{{ tag }}</button>
        }
      </div>
    </div>

    <div class="card">
      <div class="card-title">Белешка <small>Опционално</small></div>
      <textarea rows="3" [(ngModel)]="note" placeholder="Денес се случи... / Размислував за..."></textarea>
    </div>

    @if (toast()) {
      <div class="toast show">{{ toast() }}</div>
    }

    <button class="btn-save" [disabled]="saving()" (click)="save()">
      {{ saving() ? 'Зачувување...' : 'Зачувај денес →' }}
    </button>
  `,
})
export class LogComponent {
  private moodService = inject(MoodService);
  private router = inject(Router);

  moodOptions = MOODS;
  allTags = ALL_TAGS;

  selectedMood: number | null = null;
  energy = 3;
  note = '';
  selectedTags = new Set<string>();
  saving = signal(false);
  toast = signal('');

  toggleTag(tag: string) {
    this.selectedTags.has(tag) ? this.selectedTags.delete(tag) : this.selectedTags.add(tag);
  }

  async save() {
    if (!this.selectedMood) { this.showToast('Избери расположение прво!'); return; }
    this.saving.set(true);
    await this.moodService.addEntry({
      mood: this.selectedMood,
      moodName: MOOD_NAMES[this.selectedMood],
      energy: this.energy,
      tags: Array.from(this.selectedTags),
      note: this.note.trim(),
      date: new Date().toISOString(),
    });
    this.saving.set(false);
    this.selectedMood = null;
    this.energy = 3;
    this.note = '';
    this.selectedTags.clear();
    this.showToast('✓ Записот е зачуван!');
    setTimeout(() => this.router.navigate(['/history']), 1200);
  }

  showToast(msg: string) {
    this.toast.set(msg);
    setTimeout(() => this.toast.set(''), 2500);
  }
}
