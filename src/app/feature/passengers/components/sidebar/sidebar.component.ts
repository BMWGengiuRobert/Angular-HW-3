import { Component } from '@angular/core';
import { navItems } from '../../../../shared/models/nav-item.data';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  standalone: false
})
export class SidebarComponent {
  public readonly navItems = navItems;
}
