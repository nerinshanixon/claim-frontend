import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { ClaimsStore } from '../../state/claims.store';
import { saveAs } from 'file-saver';

type Str = string | undefined;

interface SearchFormValue {
  query: Str; claimNumber: Str; claimantName: Str; ssn: Str; status: Str;
  employer: Str; program: Str; claimantType: Str; brokerName: Str; adjustingOffice: Str;
  organization: Str; organization2: Str; fromIncidentDate: Str; toIncidentDate: Str; dob: Str;
  emailId: Str; phoneNumber: Str; examiner: Str; jurisdictionClaimNumber: Str; affiliatedClaimNumber: Str;
}

@Component({
  selector: 'app-search-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.scss']
})
export class SearchFormComponent {
  constructor(private fb: NonNullableFormBuilder, private store: ClaimsStore) {}

  form = this.fb.group<SearchFormValue>({
    query: '', claimNumber: '', claimantName: '', ssn: '', status: '',
    employer: '', program: '', claimantType: '', brokerName: '', adjustingOffice: '',
    organization: '', organization2: '', fromIncidentDate: '', toIncidentDate: '', dob: '',
    emailId: '', phoneNumber: '', examiner: '', jurisdictionClaimNumber: '', affiliatedClaimNumber: ''
  });

  private cleaned(): Partial<SearchFormValue> {
    const v = this.form.getRawValue();
    const out: Partial<SearchFormValue> = {};
    (Object.keys(v) as (keyof SearchFormValue)[]).forEach(k => {
      const val = v[k]?.trim();
      if (val) out[k] = val;
    });
    return out;
  }

  onSearch() { this.store.setFilters(this.cleaned()); this.store.search(); }

  onReset() {
    this.form.reset({
      query: '', claimNumber: '', claimantName: '', ssn: '', status: '',
      employer: '', program: '', claimantType: '', brokerName: '', adjustingOffice: '',
      organization: '', organization2: '', fromIncidentDate: '', toIncidentDate: '', dob: '',
      emailId: '', phoneNumber: '', examiner: '', jurisdictionClaimNumber: '', affiliatedClaimNumber: ''
    });
    this.store.setFilters({ page: 0, pageSize: 20, sort: 'incidentDate:desc' });
    this.store.search();
  }

  onExportCsv() {
    this.store.exportCsv().subscribe((blob: Blob) => saveAs(blob, 'claims.csv'));
  }
}
