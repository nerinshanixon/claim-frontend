import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BrokerService {
  private baseUrl = 'http://localhost:54617/api/brokers';

  constructor(private http: HttpClient) {}

  getAllBrokers(): Observable<{ name: string }[]> {
    return this.http.get<{ name: string }[]>(this.baseUrl);
  }
}
