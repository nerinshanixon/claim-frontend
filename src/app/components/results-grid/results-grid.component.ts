import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaimsStore } from '../../state/claims.store';

@Component({
  selector: 'app-results-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-grid.component.html',
  styleUrls: ['./results-grid.component.scss']
})
export class ResultsGridComponent {
  // Signals from the store
  items = this.store.items;
  total = this.store.total;

  // Derive pagination values from filters
  pageSize = computed(() => this.store.filters().pageSize ?? 20);
  page = computed(() => this.store.filters().page ?? 0);
  totalPages = computed(() => {
    const size = this.pageSize();
    const tot = this.total();
    return Math.max(Math.ceil((tot || 0) / (size || 1)), 1);
  });

  // Sorting state
  sortField = 'incidentDate';
  sortDir: 'asc' | 'desc' = 'desc';

  constructor(private store: ClaimsStore) {}

  setSort(field: string) {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'asc';
    }
    this.store.setFilters({ sort: `${this.sortField}:${this.sortDir}` });
    this.store.search();
  }

  firstPage() { if (this.page() > 0) { this.store.setPage(0); this.store.search(); } }
  prevPage()  { if (this.page() > 0) { this.store.setPage(this.page() - 1); this.store.search(); } }
  nextPage()  {
    const next = this.page() + 1;
    if (next < this.totalPages()) { this.store.setPage(next); this.store.search(); }
  }
  lastPage()  {
    const last = this.totalPages() - 1;
    if (last >= 0 && this.page() !== last) { this.store.setPage(last); this.store.search(); }
  }
}