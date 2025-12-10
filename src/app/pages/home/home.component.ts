import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {Router, RouterLink} from '@angular/router';
import { ProductDTO, ProductResponseDTO } from '../../dto/home.dto';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {

  sliderImages: string[] = [
    'https://images.unsplash.com/photo-1506784365847-bbad939e9335',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d'
  ];

  currentSlide = 0;
  animating = false;

  products: ProductDTO[] = [];
  loading = true;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get<ProductResponseDTO>('https://dummyjson.com/products')
      .subscribe({
        next: (res) => {
          this.products = res.products;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
  }

  nextSlide(): void {
    this.triggerAnimation();
    setTimeout(() => {
      this.currentSlide =
        (this.currentSlide + 1) % this.sliderImages.length;
    }, 300);
  }

  prevSlide(): void {
    this.triggerAnimation();
    setTimeout(() => {
      this.currentSlide =
        (this.currentSlide - 1 + this.sliderImages.length) %
        this.sliderImages.length;
    }, 300);
  }

  triggerAnimation(): void {
    this.animating = true;
    setTimeout(() => (this.animating = false), 600);
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    this.router.navigate(['/login']);
  }

  goToProduct(): void {
    this.router.navigate(['/product']);
  }
}
