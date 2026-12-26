import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { sidebarConfig } from './app.const';
import { Sidebar } from './shared/sidebar/sidebar';
import { Header } from './shared/ui/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly sidebarConfig = sidebarConfig;
}
