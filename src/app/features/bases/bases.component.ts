import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { interval, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { BaseConnectionService } from '../../core/services/base-connection.service';
import { BaseConnection } from '../../core/models/base-connection.model';
import { BaseFormDialogComponent } from './components/base-form-dialog/base-form-dialog.component';

@Component({
  selector: 'app-bases',
  templateUrl: './bases.component.html',
  styleUrls: ['./bases.component.scss']
})
export class BasesComponent implements OnInit, OnDestroy {
  bases: BaseConnection[] = [];
  loading = false;
  pollingSubscription: Subscription | null = null;

  constructor(
    private baseConnectionService: BaseConnectionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadBases();
  }

  loadBases(): void {
    this.loading = true;
    this.baseConnectionService.getBases('client_1').subscribe({
      next: data => {
        this.bases = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(BaseFormDialogComponent, {
      width: '520px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.baseConnectionService.createBase(result).subscribe({
          next: (created) => {
            this.loadBases();
            if (created?.id) {
              this.retrain(created.id);
            }
          },
          error: () => {
            this.snackBar.open('Failed to create knowledge base', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }

  delete(id?: number): void {
    if (!id) { return; }
    this.baseConnectionService.deleteBase(id).subscribe({
      next: () => this.loadBases(),
      error: () => {
        // handle delete error
      }
    });
  }

  retrain(id?: number): void {
    if (!id) { return; }

    this.baseConnectionService.syncBase(id).subscribe({
      next: () => {
        this.snackBar.open('Sync started for base', 'Close', { duration: 3000 });
        this.startPolling();
      },
      error: () => {
        this.snackBar.open('Failed to start sync', 'Close', { duration: 3000 });
      }
    });
  }

  startPolling(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
      this.pollingSubscription = null;
    }

    this.pollingSubscription = interval(5000)
      .pipe(switchMap(() => this.baseConnectionService.getBases('client_1')))
      .subscribe({
        next: (bases) => {
          this.bases = bases;

          const anyProcessing = this.bases.some(b => b.status === 'processing');
          if (!anyProcessing && this.pollingSubscription) {
            this.snackBar.open('Sync completed', 'Close', { duration: 3000 });
            this.stopPolling();
          }
        },
        error: () => {
          this.snackBar.open('Error polling sync status', 'Close', { duration: 3000 });
          this.stopPolling();
        }
      });
  }

  stopPolling(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
      this.pollingSubscription = null;
    }
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }

  getChipColor(status?: string): string {
    switch (status) {
      case 'pending': return 'warn';
      case 'processing': return 'accent';
      case 'ready': return 'primary';
      case 'error': return 'warn';
      default: return '';
    }
  }
}