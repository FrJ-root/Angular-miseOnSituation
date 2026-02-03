import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) { }

  getProducts(page: number, size: number) {
    return this.http.get<Product[]>(`${this.baseUrl}/products`).pipe(
      map(items => {
        const start = page * size;
        const paged = items.slice(start, start + size);
        return { items: paged, total: items.length };
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }

}