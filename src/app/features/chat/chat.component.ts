import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { ChatService } from '../../core/services/chat.service';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements AfterViewChecked {
  @ViewChild('messageContainer') messageContainer!: ElementRef<HTMLDivElement>;

  messages: Message[] = [];
  userInput = '';
  isLoading = false;
  clientId = 'client_1';

  constructor(private chatService: ChatService) {}

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  sendMessage(): void {
    const text = this.userInput?.trim();
    if (!text) {
      return;
    }

    this.messages.push({ role: 'user', content: text });
    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(this.clientId, text).subscribe({
      next: result => {
        this.messages.push({ role: 'ai', content: result.reply });
        this.isLoading = false;
      },
      error: () => {
        this.messages.push({ role: 'ai', content: 'Sorry, something went wrong. A support ticket will be opened.' });
        this.isLoading = false;
      }
    });
  }

  private scrollToBottom(): void {
    if (this.messageContainer) {
      this.messageContainer.nativeElement.scrollTop = this.messageContainer.nativeElement.scrollHeight;
    }
  }
}