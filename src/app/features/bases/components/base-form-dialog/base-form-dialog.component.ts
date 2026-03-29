import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-base-form-dialog',
  templateUrl: './base-form-dialog.component.html',
  styleUrls: ['./base-form-dialog.component.scss']
})
export class BaseFormDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<BaseFormDialogComponent>
  ) {
    this.form = this.fb.group({
      db_type: ['postgres', Validators.required],
      connection_string: ['', Validators.required],
      target_table: ['', Validators.required],
      pk_column: ['', Validators.required],
      problem_column: ['', Validators.required],
      solution_column: ['', Validators.required],
      classification_column: [''],
    });
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }

    const payload = {
      client_id: 'client_1',
      ...this.form.value
    };

    this.dialogRef.close(payload);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
