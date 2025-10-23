import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { ClaimsStore } from '../../state/claims.store';
import { saveAs } from 'file-saver';

type Str = string | undefined;

// ✅ Added "query" field for Quick Search
interface SearchFormValue {
  query: Str;
  claimantName: Str;
  claimNumber: Str;
  fromIncidentDate: Str;
  toIncidentDate: Str;
  ssn: Str;
  status: Str;
  employeeNumber: Str;
  affiliatedClaimNumber: Str;
  examiner: Str;
  employer: Str;
  program: Str;
  organization: Str;
  organization2: Str;
  jurisdictionClaimNumber: Str;
  claimantType: Str;
  brokerName: Str;
  adjustingOffice: Str;
  emailId: Str;
  phoneNumber: Str;
  dob: Str;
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

  // ✅ Added "query" in the form builder
  form = this.fb.group<SearchFormValue>({
    query: '',
    claimantName: '',
    claimNumber: '',
    fromIncidentDate: '',
    toIncidentDate: '',
    ssn: '',
    status: '',
    employeeNumber: '',
    affiliatedClaimNumber: '',
    examiner: '',
    employer: '',
    program: '',
    organization: '',
    organization2: '',
    jurisdictionClaimNumber: '',
    claimantType: '',
    brokerName: '',
    adjustingOffice: '',
    emailId: '',
    phoneNumber: '',
    dob: ''
  });

  // ✅ Cleans form values before sending to backend
  private cleaned(): Partial<SearchFormValue> {
    const v = this.form.getRawValue();
    const out: Partial<SearchFormValue> = {};

    (Object.keys(v) as (keyof SearchFormValue)[]).forEach(k => {
      let val = v[k]?.toString().trim();
      if (val) {
        // Convert date values to yyyy-MM-dd
        if (k.toLowerCase().includes('date') || k === 'dob') {
          const parsed = new Date(val);
          if (!isNaN(parsed.getTime())) {
            val = parsed.toISOString().split('T')[0];
          }
        }
        out[k] = val;
      }
    });

    return out;
  }

  // ✅ Handles form submit event
  onSubmit(event: Event) {
    event.preventDefault();
    console.log('Angular submitting search...');
    this.onSearch();
  }

  // ✅ Executes search via store
  onSearch() {
    console.log('Submitting search via Angular');
    this.store.setFilters(this.cleaned());
    this.store.search();
  }

  // ✅ Clears form and results
  onReset() {
    console.log('Resetting form and clearing all results...');
    this.form.reset({
      query: '',
      claimantName: '',
      claimNumber: '',
      fromIncidentDate: '',
      toIncidentDate: '',
      ssn: '',
      status: '',
      employeeNumber: '',
      affiliatedClaimNumber: '',
      examiner: '',
      employer: '',
      program: '',
      organization: '',
      organization2: '',
      jurisdictionClaimNumber: '',
      claimantType: '',
      brokerName: '',
      adjustingOffice: '',
      emailId: '',
      phoneNumber: '',
      dob: ''
    });

    this.store.clear(); // Clears grid + filters
  }

  // ✅ Triggers export
  onExportCsv() {
    this.store.exportCsv().subscribe((blob: Blob) => saveAs(blob, 'claims.csv'));
  }
}
