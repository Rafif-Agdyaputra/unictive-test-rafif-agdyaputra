export interface ProductDTO {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export interface ProductResponseDTO {
  products: ProductDTO[];
  total: number;
  skip: number;
  limit: number;
}
