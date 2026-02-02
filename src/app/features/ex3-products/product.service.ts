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

  getProducts(page: number, size: number): Observable<{ items: Product[]; total: number }> {
    // TODO: Appeler l'API: this.baseUrl + '/products'
    // Vous devez récupérer tous les produits, puis faire la pagination manuellement (slice)
    // ou afficher tout.
    // L'API renvoie un Product[].
    // Retourner un Observable<{ items: Product[], total: number }>
    return of({ items: [], total: 0 });
  }

  getProductById(id: number): Observable<Product> {
    // TODO: Appeler l'API: this.baseUrl + '/products/' + id
    // Retourner un Observable<Product>
    // @ts-ignore
    return of(null);
  }
}
