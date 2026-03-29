import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SpinnerComponent } from './components/spinner/spinner.component';

@NgModule({
  declarations: [NavbarComponent, SpinnerComponent],
  imports: [CommonModule, RouterModule],
  exports: [NavbarComponent, SpinnerComponent]
})
export class SharedModule { }