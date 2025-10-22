import { Injectable, signal, computed } from "@angular/core";
import { CartItem } from "../models/cart-item.model";
import { FoodItem } from "../models/food-item.model";

@Injectable({
  providedIn: "root",
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();
  readonly itemCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly totalAmount = computed(() =>
    this.cartItems().reduce(
      (sum, item) => sum + item.foodItem.price * item.quantity,
      0
    )
  );

  addToCart(
    foodItem: FoodItem,
    quantity: number = 1,
    specialInstructions?: string
  ): void {
    const currentItems = this.cartItems();
    const existingItemIndex = currentItems.findIndex(
      (item) => item.foodItem.id === foodItem.id
    );

    if (existingItemIndex > -1) {
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItems.set(updatedItems);
    } else {
      this.cartItems.set([
        ...currentItems,
        { foodItem, quantity, specialInstructions },
      ]);
    }
  }

  removeFromCart(foodItemId: string): void {
    this.cartItems.set(
      this.cartItems().filter((item) => item.foodItem.id !== foodItemId)
    );
  }

  updateQuantity(foodItemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(foodItemId);
      return;
    }

    const updatedItems = this.cartItems().map((item) =>
      item.foodItem.id === foodItemId ? { ...item, quantity } : item
    );
    this.cartItems.set(updatedItems);
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  getCartItems(): CartItem[] {
    return this.cartItems();
  }
}
