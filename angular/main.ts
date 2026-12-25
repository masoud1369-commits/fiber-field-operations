import '@angular/compiler';
import {Component, computed, provideZonelessChangeDetection, signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';

type District = 'شرق' | 'غرب';
type Outcome = 'پیگیری' | 'تکمیل';
interface Building {
  id: number;
  district: District;
  visits: readonly Outcome[];
}

const buildings: Building[] = [
  {id: 11, district: 'غرب', visits: []},
  {id: 12, district: 'غرب', visits: ['پیگیری']},
  {id: 13, district: 'غرب', visits: ['پیگیری', 'تکمیل']},
  {id: 14, district: 'غرب', visits: []},
  {id: 21, district: 'شرق', visits: ['پیگیری', 'پیگیری']},
  {id: 22, district: 'شرق', visits: ['تکمیل']},
  {id: 23, district: 'شرق', visits: []},
  {id: 24, district: 'شرق', visits: ['پیگیری']}
];

@Component({
  selector: 'visit-desk',
  standalone: true,
  template: `
    <h1>پوشش میدانی فیبر · دادهٔ تمرینی</h1>
    <nav aria-label="محدوده">
      @for (area of districts; track area) {
        <button [attr.aria-pressed]="district() === area" (click)="changeDistrict(area)">
          {{ area }}
        </button>
      }
    </nav>
    <article aria-live="polite">
      <strong>{{ covered() }} از {{ visible().length }} ساختمان بازدید شده</strong>
      <progress [value]="covered()" [max]="visible().length" aria-label="پوشش"></progress>
      {{ totalVisits() }} مراجعه · {{ pending().length }} ساختمان در انتظار پیگیری
    </article>
    <nav aria-label="انتخاب ساختمان">
      @for (building of visible(); track building.id) {
        <button [attr.aria-pressed]="building.id === selected().id" (click)="selectedId.set(building.id)">
          پلاک {{ building.id }} · {{ building.visits.at(-1) ?? 'جدید' }}
        </button>
      }
    </nav>
    <article>
      <h2>پلاک {{ selected().id }}</h2>
      <ol>
        @for (outcome of selected().visits; track $index) {
          <li>{{ outcome }}</li>
        } @empty { <li>هنوز مراجعه‌ای ثبت نشده است.</li> }
      </ol>
      <button (click)="record('پیگیری')">ثبت برای پیگیری</button>
      <button class="primary" (click)="record('تکمیل')">ثبت تکمیل بازدید</button>
      @if (selected().visits.length > originalCount()) {
        <button (click)="undoVisit()">لغو آخرین ثبت</button>
      }
    </article>
    <button (click)="reset()">بازنشانی داده‌های تمرینی</button>
  `
})
class VisitDesk {
  readonly districts = ['همه', 'شرق', 'غرب'] as const;
  readonly district = signal<District | 'همه'>('همه');
  readonly records = signal(buildings);
  readonly selectedId = signal(21);
  readonly originalCount = computed(() =>
    buildings.find(building => building.id === this.selected().id)?.visits.length ?? 0
  );

  readonly visible = computed(() => this.records().filter(building =>
    this.district() === 'همه' || building.district === this.district()
  ));
  readonly selected = computed(() =>
    this.visible().find(building => building.id === this.selectedId()) ?? this.visible()[0]
  );
  readonly covered = computed(() => this.visible().filter(building => building.visits.length > 0).length);
  readonly pending = computed(() => this.visible().filter(building => building.visits.at(-1) === 'پیگیری'));
  readonly totalVisits = computed(() => this.visible().reduce((total, building) =>
    total + building.visits.length, 0
  ));

  changeDistrict(area: District | 'همه') {
    this.district.set(area);
    this.selectedId.set(this.selected().id);
  }

  record(outcome: Outcome) {
    const id = this.selected().id;
    this.records.update(current => current.map(building =>
      building.id === id ? {...building, visits: [...building.visits, outcome]} : building
    ));
  }

  undoVisit() {
    const selected = this.selected();
    if (selected.visits.length <= this.originalCount()) return;
    this.records.update(rows => rows.map(row => row.id === selected.id
      ? {...row, visits: row.visits.slice(0, -1)} : row
    ));
  }

  reset() {
    this.records.set(buildings);
    this.district.set('همه');
    this.selectedId.set(21);
  }
}

bootstrapApplication(VisitDesk, {providers: [provideZonelessChangeDetection()]});
