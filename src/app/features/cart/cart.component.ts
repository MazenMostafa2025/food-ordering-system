import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { CartService } from "../../core/services/cart.service";
import { CartItemComponent } from "./cart-item/cart-item.component";

@Component({
  selector: "app-cart",
  standalone: true,
  imports: [CommonModule, CartItemComponent],
  templateUrl: "./cart.component.html",
})
export class CartComponent {
  cartService = inject(CartService);
  private router = inject(Router);

  proceedToCheckout(): void {
    if (this.cartService.items().length === 0) {
      alert("Your cart is empty!");
      return;
    }
    this.router.navigate(["/checkout"]);
  }

  continueShopping(): void {
    this.router.navigate(["/menu"]);
  }
}
