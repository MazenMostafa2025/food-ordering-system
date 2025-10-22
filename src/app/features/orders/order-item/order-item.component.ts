import { Component, inject, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Order } from "../../../core/models/order.model";
import { OrderService } from "../../../core/services/order.service";

@Component({
  selector: "app-order-item",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./order-item.component.html",
})
export class OrderItemComponent {
  @Input({ required: true }) order!: Order;
  private orderService = inject(OrderService);
  cancelOrder(orderId: string): void {
    this.orderService.cancelOrder(orderId);
  }
}
