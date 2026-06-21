import { Component, Output, EventEmitter } from '@angular/core';

@Component({
    standalone: true,
    selector: 'app-nav-items',
    template:`
        <button (click)="select('home')"> Home </button>
        <button (click)="select('enquiry')"> Enquiry </button>
    `
})
export class NavItemsComponent {
    @Output() navigate = new EventEmitter<string>();

    select(page: string) {
        this.navigate.emit(page);

    }
}