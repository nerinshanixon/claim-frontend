import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-export-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" (click)="emit('csv')">Export CSV</button>
    <button type="button" (click)="emit('xlsx')">Export XLSX</button>
  `
})
export class ExportMenuComponent {
  @Output() export = new EventEmitter<'csv' | 'xlsx'>();
  emit(fmt: 'csv' | 'xlsx') { this.export.emit(fmt); }
}
