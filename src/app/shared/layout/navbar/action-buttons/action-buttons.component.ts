import { Component } from '@angular/core';
import { CartTogglerComponent } from '../cart-toggler/cart-toggler.component';

@Component({
  standalone: true,
  selector: 'app-action-buttons',
  imports: [CartTogglerComponent],
  templateUrl: './action-buttons.component.html',
  styleUrl: './action-buttons.component.css',
})
export class ActionButtonsComponent {}
