import { Component, ViewChild, AfterViewInit, HostListener, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { ClaimsStore } from '../../state/claims.store';

@Component({
  selector: 'app-results-grid',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule
  ],
  templateUrl: './results-grid.component.html',
  styleUrls: ['./results-grid.component.scss']
})
export class ResultsGridComponent implements AfterViewInit {
  displayedColumns: string[] = [
    'claimNumber', 'claimantName', 'status', 'incidentDate', 'examiner',
    'employer', 'program', 'organization', 'organization2', 'adjustingOffice',
    'brokerName', 'claimantType', 'jurisdictionClaimNumber', 'affiliatedClaimNumber',
    'emailId', 'phoneNumber', 'ssn', 'dob'
  ];

  dataSource = new MatTableDataSource<any>([]);
  columnFilters: Record<string, string> = {};
  activeFilter: string | null = null;
  popupPosition: { top: string; left: string } = { top: '0px', left: '0px' };

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(public store: ClaimsStore) {
    // ✅ Reactively update the grid whenever store changes
    effect(() => {
      const items = this.store.items();
      this.dataSource.data = items ?? [];
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  /** ✅ Convert camelCase column name to readable text */
  headerLabel(col: string): string {
    if (!col) return '';
    const spaced = col.replace(/([A-Z])/g, ' $1').trim();
    return spaced.charAt(0).toUpperCase() + spaced.slice(1);
  }

  /** ✅ Toggle the filter popup for a given column */
  toggleFilter(col: string, event: MouseEvent): void {
    event.stopPropagation();

    // Close same popup if already open
    if (this.activeFilter === col) {
      this.activeFilter = null;
      return;
    }

    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const popupWidth = 240;
    const margin = 10;

    let left = rect.left - 100;
    let top = rect.bottom + 8;

    // Prevent popup from overflowing off screen
    if (left + popupWidth > window.innerWidth - margin) {
      left = window.innerWidth - popupWidth - margin;
    }
    if (left < margin) left = margin;
    if (top + 160 > window.innerHeight) top = rect.top - 160;

    this.popupPosition = { top: `${top}px`, left: `${left}px` };
    this.activeFilter = col;
  }

  /** ✅ Apply filter for selected column */
  applyColumnFilter(col: string | null): void {
    if (!col) return;
    const value = this.columnFilters[col]?.trim().toLowerCase() || '';

    this.dataSource.filterPredicate = (data, filter) => {
      const cell = data[col] ? data[col].toString().toLowerCase() : '';
      return cell.includes(filter);
    };

    this.dataSource.filter = value;
    this.activeFilter = null; // close popup
  }

  /** ✅ Clear filter for selected column */
  clearColumnFilter(col: string | null): void {
    if (!col) return;
    this.columnFilters[col] = '';
    this.dataSource.filter = '';
    this.activeFilter = null; // close popup
  }

  /** ✅ ngFor trackBy optimization */
  trackByFn(index: number, col: string): string {
    return col;
  }

  /** ✅ Close popup when clicking outside */
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.filter-popup') && !target.closest('.filter-icon')) {
      this.activeFilter = null;
    }
  }
}
