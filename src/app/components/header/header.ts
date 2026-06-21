import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { NavItemsComponent } from "../nav-items/nav-items";
import { Router } from '@angular/router';


@Component({
    standalone: true,
    selector: 'app-header',
    imports: [CommonModule, NavItemsComponent, NavItemsComponent],
    templateUrl: './header.html',
    styleUrls: ['./header.css']
})
export class HeaderComponent {
    constructor (private router: Router) {}
    onNavigate(page: string) {
        this.router.navigate([page === 'home' ? '/' : '/enquiry']);
    }
}