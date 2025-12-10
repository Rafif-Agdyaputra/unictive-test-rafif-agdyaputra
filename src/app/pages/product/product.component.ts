import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  limit = 10;
  skip = 0;
  total = 0;
  loading = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.loading = true;

    fetch(`https://dummyjson.com/products?limit=${this.limit}&skip=${this.skip}&select=title,price`)
      .then(res => res.json())
      .then(data => {
        this.products = data.products.map((p: any, i: number) => ({
          ...p,
          id: p.id ?? `${this.skip}-${i}`
        }));

        this.total = data.total;
      })
      .finally(() => (this.loading = false));
  }


  nextPage() {
    if (this.skip + this.limit < this.total) {
      this.skip += this.limit;
      this.fetchProducts();
    }
  }

  prevPage() {
    if (this.skip > 0) {
      this.skip -= this.limit;
      this.fetchProducts();
    }
  }

  goToHome(): void {
    this.router.navigate(['/home']);
  }
}
