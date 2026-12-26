import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarSection } from './sidebar.model';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'ui-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  public readonly config = input.required<SidebarSection[]>();
}
