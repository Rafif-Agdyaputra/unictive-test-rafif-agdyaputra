import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  templateUrl: './product-detail.component.html',
  imports: [
    RouterLink
  ]
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  loading = true;
  id!: string;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.fetchProduct();
  }

  fetchProduct() {
    fetch(`https://dummyjson.com/products/${this.id}`)
      .then((res) => res.json())
      .then((data) => (this.product = data))
      .finally(() => (this.loading = false));
  }
}
