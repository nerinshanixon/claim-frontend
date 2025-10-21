import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClaimsStore } from '../../state/claims.store';

@Component({
  selector: 'app-results-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './results-grid.component.html',
  styleUrls: ['./results-grid.component.scss']
})
export class ResultsGridComponent {
  private store = inject(ClaimsStore);

  // Columns with label + field mapping
  columns = [
    { label: 'Claim #', field: 'claimNumber' },
    { label: 'Claimant Name', field: 'claimantName' },
    { label: 'Status', field: 'status' },
    { label: 'Incident Date', field: 'incidentDate' },
    { label: 'Examiner', field: 'examiner' },
    { label: 'Employer', field: 'employer' },
    { label: 'Program', field: 'program' },
    { label: 'Organization 1', field: 'organization' },
    { label: 'Organization 2', field: 'organization2' },
    { label: 'Adjusting Office', field: 'adjustingOffice' },
    { label: 'Broker', field: 'brokerName' },
    { label: 'Claimant Type', field: 'claimantType' },
    { label: 'Jurisdiction Claim #', field: 'jurisdictionClaimNumber' },
    { label: 'Affiliated Claim #', field: 'affiliatedClaimNumber' },
    { label: 'Email ID', field: 'emailId' },
    { label: 'Phone', field: 'phoneNumber' },
    { label: 'SSN', field: 'ssn' },
    { label: 'DOB', field: 'dob' }
  ];

  // Signals
  items = this.store.items;
  total = this.store.total;
  page = this.store.page;
  pageSize = this.store.pageSize;

  // Sorting + filtering states
  sortField = '';
  sortDir: 'asc' | 'desc' = 'asc';
  activeFilter: string | null = null;
  filterValues: Record<string, string> = {};

  pageInput = this.page() + 1;

  totalPages = computed(() => {
    const total = this.total();
    const pageSize = this.pageSize();
    return total > 0 ? Math.ceil(total / pageSize) : 1;
  });

  startEntry = computed(() => (this.total() > 0 ? this.page() * this.pageSize() + 1 : 0));
  endEntry = computed(() => Math.min((this.page() + 1) * this.pageSize(), this.total()));

  // Sorting toggle
  toggleSort(field: string) {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'asc';
    }
    this.store.setFilters({ sort: `${field}:${this.sortDir}` });
    this.store.search();
  }

  // Filter handlers
  toggleFilter(field: string) {
    this.activeFilter = this.activeFilter === field ? null : field;
  }

  applyFilter(field: string) {
    this.store.setFilters({ [field]: this.filterValues[field] });
    this.store.search();
    this.activeFilter = null;
  }

  clearFilter(field: string) {
    this.filterValues[field] = '';
    this.store.setFilters({ [field]: '' });
    this.store.search();
    this.activeFilter = null;
  }

  // Pagination
  firstPage() {
    this.store.setPage(0);
    this.store.search();
    this.pageInput = 1;
  }

  prevPage() {
    if (this.page() > 0) {
      this.store.setPage(this.page() - 1);
      this.store.search();
      this.pageInput = this.page() + 1;
    }
  }

  nextPage() {
    if (this.page() + 1 < this.totalPages()) {
      this.store.setPage(this.page() + 1);
      this.store.search();
      this.pageInput = this.page() + 1;
    }
  }

  lastPage() {
    const last = this.totalPages() - 1;
    this.store.setPage(last);
    this.store.search();
    this.pageInput = this.totalPages();
  }

  goToPage() {
    const p = Math.max(1, Math.min(this.pageInput, this.totalPages()));
    this.store.setPage(p - 1);
    this.store.search();
  }
}
