import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchFormComponent } from './components/search-form/search-form.component';
import { ResultsGridComponent } from './components/results-grid/results-grid.component';
import { ExportMenuComponent } from './components/export-menu/export-menu.component';
import { ClaimsStore } from './state/claims.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchFormComponent, ResultsGridComponent, ExportMenuComponent],
  template: `
    <header class="hdr"><h1>Claims Search</h1></header>
    <section class="content">
      <app-search-form></app-search-form>
      <app-export-menu (export)="export($event)"></app-export-menu>
      <app-results-grid></app-results-grid>
    </section>
  `
})
export class AppComponent {
  private store = inject(ClaimsStore);

  export(_fmt: 'csv' | 'xlsx') {
    this.store.exportCsv().subscribe((blob: Blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'claims.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
}
