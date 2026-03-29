import { Injectable, ErrorHandler } from '@angular/core';

@Injectable()
export class ErrorHandlerService implements ErrorHandler {

  constructor() { }

  handleError(error: any): void {
    // TODO: Implement error handling
    console.error('An error occurred:', error);
  }
}