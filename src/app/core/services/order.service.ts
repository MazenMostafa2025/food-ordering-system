import { Injectable, signal } from "@angular/core";
import { Order, OrderStatus } from "../models/order.model";
import { CartItem } from "../models/cart-item.model";

@Injectable({
  providedIn: "root",
})
export class OrderService {
  private orders = signal<Order[]>([]);

  getOrders() {
    return this.orders.asReadonly();
  }

  createOrder(
    userId: string,
    items: CartItem[],
    deliveryAddress: string,
    contactNumber: string,
    notes?: string
  ): Order {
    const totalAmount = items.reduce(
      (sum, item) => sum + item.foodItem.price * item.quantity,
      0
    );

    const newOrder: Order = {
      id: this.generateOrderId(),
      userId,
      items,
      totalAmount,
      status: OrderStatus.PENDING,
      deliveryAddress,
      contactNumber,
      orderDate: new Date(),
      estimatedDeliveryTime: this.calculateEstimatedDelivery(items),
      notes,
    };

    this.orders.set([newOrder, ...this.orders()]);
    return newOrder;
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orders().find((order) => order.id === orderId);
  }

  getUserOrders(userId: string): Order[] {
    return this.orders().filter((order) => order.userId === userId);
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    const updatedOrders = this.orders().map((order) =>
      order.id === orderId ? { ...order, status } : order
    );
    this.orders.set(updatedOrders);
  }

  cancelOrder(orderId: string): void {
    this.updateOrderStatus(orderId, OrderStatus.CANCELLED);
  }

  private generateOrderId(): string {
    return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private calculateEstimatedDelivery(items: CartItem[]): Date {
    const maxPrepTime = Math.max(
      ...items.map((item) => item.foodItem.preparationTime)
    );
    const deliveryTime = maxPrepTime + 30; // Add 30 minutes for delivery
    const estimatedTime = new Date();
    estimatedTime.setMinutes(estimatedTime.getMinutes() + deliveryTime);
    return estimatedTime;
  }
}
