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

  setFilters(patch: Partial<SearchRequest>) {
    this.filters.update(f => ({ ...f, ...patch, page: 0 }));
  }

  setPage(page: number) {
    this.filters.update(f => ({ ...f, page }));
  }

  search() {
    this.loading.set(true);
    this.api.search(this.filters())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((res: SearchResponse) => {
        this.items.set(res.items ?? []);
        this.total.set(res.total ?? 0);
      });
  }

  exportCsv() {
    return this.api.exportCsv(this.filters());
  }

  // ✅ FIX: Added clear() method
  clear() {
    this.items.set([]);
    this.total.set(0);
    this.filters.set({ page: 0, pageSize: 20, sort: 'incidentDate:desc' });
  }
}
