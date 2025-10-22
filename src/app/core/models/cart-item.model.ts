import { FoodItem } from "./food-item.model";

export interface CartItem {
  foodItem: FoodItem;
  quantity: number;
  specialInstructions?: string;
}
