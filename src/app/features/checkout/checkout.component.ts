import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { CartService } from "../../core/services/cart.service";
import { OrderService } from "../../core/services/order.service";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-checkout",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./checkout.component.html",
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private authService = inject(AuthService);
  private router = inject(Router);

  deliveryAddress: string = "";
  contactNumber: string = "";
  notes: string = "";

  cartItems = this.cartService.items;
  totalAmount = this.cartService.totalAmount;
  currentUser = this.authService.user;

  ngOnInit(): void {
    if (this.currentUser()) {
      this.contactNumber = this.currentUser()!.phone;
      this.deliveryAddress = this.currentUser()!.address || "";
    }
  }

  placeOrder(): void {
    if (!this.deliveryAddress || !this.contactNumber) {
      alert("Please fill in all required fields!");
      return;
    }

    const userId = this.currentUser()?.id || "guest";
    const order = this.orderService.createOrder(
      userId,
      this.cartService.getCartItems(),
      this.deliveryAddress,
      this.contactNumber,
      this.notes
    );

    this.cartService.clearCart();
    alert(`Order placed successfully! Order ID: ${order.id}`);
    this.router.navigate(["/orders"]);
  }
}
