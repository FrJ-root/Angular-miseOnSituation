import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from './product.service';

@Component({
  standalone: true,
  selector: 'app-products-list',
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <h2>Ex3 — Consommation API</h2>

    <div style="margin:10px 0">
      <input [(ngModel)]="filter" placeholder="Search by title..." style="width:320px" />
      <button (click)="load()" style="margin-left:8px">Apply</button>
    </div>

    <div *ngIf="loading">Loading...</div>

    <table *ngIf="!loading" border="1" cellpadding="8" style="border-collapse:collapse;width:100%;max-width:980px">
      <tr>
        <th>ID</th><th>Title</th><th>Price</th><th>Category</th><th>Action</th>
      </tr>
      <tr *ngFor="let p of items">
        <td>{{ p.id }}</td>
        <td>{{ p.title }}</td>
        <td>{{ p.price }}</td>
        <td>{{ p.category }}</td>
        <td><a [routerLink]="['/products', p.id]">View</a></td>
      </tr>
    </table>

    <div style="margin-top:12px">
      <button (click)="prev()" [disabled]="page===0">Prev</button>
      <span style="margin:0 10px">Page {{ page + 1 }} / {{ totalPages }}</span>
      <button (click)="next()" [disabled]="(page+1)>=totalPages">Next</button>
    </div>

    <!-- TODO: tri price asc/desc -->
  `,
})
export class ProductsListComponent {
  items: Product[] = [];
  loading = false;

  page = 0;
  size = 5;
  total = 0;

  filter = '';

  get totalPages() {
    return Math.max(1, Math.ceil(this.total / this.size));
  }

  constructor(private ps: ProductService) {
    this.load();
  }

  load() {
    this.loading = true;
    this.ps.getProducts(this.page, this.size).subscribe({
      next: res => {
        this.items = res.items.filter(p =>
          p.title.toLowerCase().includes(this.filter.toLowerCase())
        );
        this.total = res.total;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  next() {
    this.page++;
    this.load();
  }

  prev() {
    this.page--;
    this.load();
  }
}