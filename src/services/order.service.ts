import { OrderRepository } from '../repositories/order.repository';
import { ProductRepository } from '../repositories/product.repository';
import { UserRepository } from '../repositories/user.repository';

interface OrderItemDto {
  productId: string;
  quantity: number;
}

export class OrderService {
  private orderRepository: OrderRepository;
  private productRepository: ProductRepository;
  private userRepository: UserRepository;

  constructor() {
    this.orderRepository = new OrderRepository();
    this.productRepository = new ProductRepository();
    this.userRepository = new UserRepository();
  }

  async createOrder(userId: string, items: OrderItemDto[]) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new Error('User not found');

    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await this.productRepository.findById(item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${product.name}`);
      }

      totalAmount += product.price * item.quantity;
      validatedItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    return this.orderRepository.createOrderWithItems(userId, validatedItems, totalAmount);
  }

  async getAllOrders() {
    return this.orderRepository.findAll();
  }
}
