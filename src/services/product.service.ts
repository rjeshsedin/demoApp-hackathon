import { ProductRepository } from '../repositories/product.repository';
import { Prisma } from '@prisma/client';

export class ProductService {
  private productRepository: ProductRepository;

  constructor() {
    this.productRepository = new ProductRepository();
  }

  async createProduct(data: Prisma.ProductCreateInput) {
    return this.productRepository.create(data);
  }

  async getAllProducts() {
    return this.productRepository.findAll();
  }

  async getProductById(id: string) {
    const product = await this.productRepository.findById(id);
    if (!product) throw new Error('Product not found');
    return product;
  }

  async updateProduct(id: string, data: Prisma.ProductUpdateInput) {
    await this.getProductById(id); // Ensure product exists
    return this.productRepository.update(id, data);
  }

  async deleteProduct(id: string) {
    await this.getProductById(id); // Ensure product exists
    return this.productRepository.delete(id);
  }
}
