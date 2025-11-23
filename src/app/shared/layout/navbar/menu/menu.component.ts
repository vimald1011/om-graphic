import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';

@Component({
  standalone: true,
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent implements OnInit {
  menuItems: any[] = [];
  constructor(private __menuItems: CategoryService) {}
  ngOnInit(): void {
    this.menuItems = this.__menuItems.categoriesItems();
  }
}
