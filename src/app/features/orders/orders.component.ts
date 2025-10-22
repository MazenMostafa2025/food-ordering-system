import { Component, inject, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { OrderService } from "../../core/services/order.service";
import { AuthService } from "../../core/services/auth.service";
import { OrderItemComponent } from "./order-item/order-item.component";

@Component({
  selector: "app-orders",
  standalone: true,
  imports: [CommonModule, OrderItemComponent],
  templateUrl: "./orders.component.html",
})
export class OrdersComponent {
  private orderService = inject(OrderService);
  private authService = inject(AuthService);

  userOrders = computed(() => {
    const userId = this.authService.user()?.id;
    return userId ? this.orderService.getUserOrders(userId) : [];
  });
}
