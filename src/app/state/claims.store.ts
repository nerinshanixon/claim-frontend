import { Injectable, signal, computed } from '@angular/core';
import { finalize } from 'rxjs';
import { ClaimDto, SearchRequest, SearchResponse, ClaimsService } from '../services/claims.service';

@Injectable({ providedIn: 'root' })
export class ClaimsStore {
  filters = signal<SearchRequest>({ page: 0, pageSize: 20, sort: 'incidentDate:desc' });
  loading = signal(false);
  items = signal<ClaimDto[]>([]);
  total = signal(0);
  page = computed(() => this.filters().page ?? 0);
  pageSize = computed(() => this.filters().pageSize ?? 20);

  constructor(private api: ClaimsService) {}

  // 🔹 Update filter state
  setFilters(patch: Partial<SearchRequest>) {
    this.filters.update(f => ({ ...f, ...patch, page: 0 }));
  }

  // 🔹 Set page number for pagination
  setPage(page: number) { 
    this.filters.update(f => ({ ...f, page })); 
  }

  // 🔹 Perform API search
  search() {
    this.loading.set(true);
    this.api.search(this.filters())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((res: SearchResponse) => {
        this.items.set(res.items ?? []);
        this.total.set(res.total ?? 0);
      });
  }

  // 🔹 Export CSV
  exportCsv() { 
    return this.api.exportCsv(this.filters()); 
  }

  // 🔹 🧹 Clear everything (Reset)
  clear() {
    this.items.set([]);   // Remove all table data
    this.total.set(0);    // Reset total count
    this.filters.set({ page: 0, pageSize: 20, sort: 'incidentDate:desc' }); // Default filters
  }
}
