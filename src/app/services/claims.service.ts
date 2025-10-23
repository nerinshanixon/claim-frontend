import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// =============================
// 🌐 Service Definition
// =============================
@Injectable({
  providedIn: 'root'
})
export class ClaimsService {
  private baseUrl = 'http://localhost:54617/api/claims';

  constructor(private http: HttpClient) {}

  // 🔹 SEARCH claims (returns paginated response)
  search(req: SearchRequest): Observable<SearchResponse> {
    return this.http.post<SearchResponse>(`${this.baseUrl}/search`, req);
  }

  // 🔹 EXPORT claims to CSV (backend returns Blob)
  exportCsv(req: SearchRequest): Observable<Blob> {
    return this.http.post(`${this.baseUrl}/export`, req, { responseType: 'blob' });
  }
}

// =============================
// 🧾 Interfaces (can move to models/claim.model.ts)
// =============================

// 🔹 Request payload for searching
export interface SearchRequest {
  query?: string;
  claimNumber?: string;
  claimantName?: string;
  ssn?: string;
  status?: string;
  employer?: string;
  program?: string;
  claimantType?: string;
  brokerName?: string;
  adjustingOffice?: string;
  organization?: string;
  organization2?: string;
  fromIncidentDate?: string;
  toIncidentDate?: string;
  dob?: string;
  emailId?: string;
  phoneNumber?: string;
  examiner?: string;
  jurisdictionClaimNumber?: string;
  affiliatedClaimNumber?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
}

// 🔹 Claim record returned from backend
export interface ClaimDto {
  id: number;
  claimNumber: string;
  examiner: string;
  organization: string;
  emailId: string;
  incidentDate: string;
  employer: string;
  organization2: string;
  phoneNumber: string;
  ssn: string;
  status: string;
  program: string;
  jurisdictionClaimNumber: string;
  dob: string;
  claimantName: string;
  employeeNumber: string;
  affiliatedClaimNumber: string;
  claimantType: string;
  brokerName: string;
  adjustingOffice: string;
}

// 🔹 Paginated response wrapper
export interface SearchResponse {
  items: ClaimDto[];
  page: number;
  pageSize: number;
  total: number;
}
