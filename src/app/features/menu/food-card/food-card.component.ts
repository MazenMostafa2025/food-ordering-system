import { Component, Input, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FoodItem } from "../../../core/models/food-item.model";
import { CartService } from "../../../core/services/cart.service";

@Component({
  selector: "app-food-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./food-card.component.html",
})
export class FoodCardComponent {
  @Input({ required: true }) foodItem!: FoodItem;
  private cartService = inject(CartService);

  addToCart(): void {
    this.cartService.addToCart(this.foodItem);
    alert(`${this.foodItem.name} added to cart!`);
  }
}
