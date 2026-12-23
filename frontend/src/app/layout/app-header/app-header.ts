import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './app-header.html',
})
export class AppHeader {
  protected readonly links = [
    { path: '/', label: 'Ask', exact: true },
    { path: '/policies', label: 'All policies', exact: false },
    { path: '/manage', label: 'Manage', exact: false },
  ];
}
