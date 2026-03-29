import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  constructor(private api: ApiService) { }

  sendMessage(clientId: string, message: string): Observable<{ reply: string }> {
    return this.api.post<{ reply: string }>('/chat', { client_id: clientId, message });
  }
}