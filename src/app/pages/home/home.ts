import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LaptopService } from '../../services/laptop.service';
import { Laptop } from '../../models/laptop';
import { firstValueFrom } from 'rxjs';
import { UppercaseBrandPipe } from '../../pipes/upeercase-brand.pipe';
import { BrandComponent } from "../../components/brand/brand";
import { FeatureComponent } from '../../components/feature/feature';
import {Meta, Title} from '@angular/platform-browser';

@Component({
  standalone: true,
  imports: [CommonModule, UppercaseBrandPipe, BrandComponent, FeatureComponent],
  templateUrl: './home.html'
})
export class HomePage {

  laptops: Laptop[] = [];

  constructor(
    private laptopService: LaptopService,
    private router: Router,
    private meta: Meta, private title: Title
  ) {
    this.loadLaptops();
    this.title.setTitle('Laptop Store - Home');
    this.meta.updateTag({ name: 'description', content: 'Buy the best laptops online!' });
  }

  async loadLaptops() {
    this.laptops = await firstValueFrom(this.laptopService.laptops$);
  }

  viewDetails(id: number) {
    this.router.navigate(['/laptop', id]);
  }
}
