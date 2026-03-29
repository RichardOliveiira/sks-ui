import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { BaseConnection } from '../models/base-connection.model';

@Injectable({
  providedIn: 'root'
})
export class BaseConnectionService {
  constructor(private api: ApiService) {}

  getBases(clientId: string): Observable<BaseConnection[]> {
    return this.api.get<BaseConnection[]>(`/bases/${clientId}`);
  }

  createBase(data: BaseConnection): Observable<BaseConnection> {
    return this.api.post<BaseConnection>('/bases', data);
  }

  deleteBase(id: number): Observable<void> {
    return this.api.delete<void>(`/bases/${id}`);
  }

  syncBase(id: number): Observable<any> {
    return this.api.post<any>(`/bases/${id}/sync`, {});
  }
}

