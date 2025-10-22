import { Component, Input, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CartItem } from "../../../core/models/cart-item.model";
import { CartService } from "../../../core/services/cart.service";

@Component({
  selector: "app-cart-item",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./cart-item.component.html",
})
export class CartItemComponent {
  @Input({ required: true }) cartItem!: CartItem;
  private cartService = inject(CartService);

  increaseQuantity(): void {
    this.cartService.updateQuantity(
      this.cartItem.foodItem.id,
      this.cartItem.quantity + 1
    );
  }

  decreaseQuantity(): void {
    if (this.cartItem.quantity > 1) {
      this.cartService.updateQuantity(
        this.cartItem.foodItem.id,
        this.cartItem.quantity - 1
      );
    }
  }

  removeItem(): void {
    this.cartService.removeFromCart(this.cartItem.foodItem.id);
  }
}
