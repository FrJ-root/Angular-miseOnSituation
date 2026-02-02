import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from './product.service';

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Produit – Détails</h2>
    <a routerLink="/products">← Back</a>

    <div *ngIf="loading">Loading...</div>

    <div *ngIf="!loading && product" style="max-width:760px;border:1px solid #ddd;padding:12px;border-radius:8px">
      <h3>{{ product.title }}</h3>
      <p><b>Price:</b> {{ product.price }}</p>
      <p><b>Category:</b> {{ product.category }}</p>
      <p>{{ product.description }}</p>
      <img [src]="product.image" width="180" alt="img" />
    </div>

    <!-- TODO: bouton Add to cart (mock) -->
  `,
})
export class ProductDetailComponent {
  product: Product | null = null;
  loading = false;

  constructor(private route: ActivatedRoute, private ps: ProductService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;
    this.ps.getProductById(id).subscribe({
      next: (p) => { this.product = p; this.loading = false; },
      error: () => (this.loading = false),
    });
  }
}
