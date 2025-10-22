import { Injectable, signal } from "@angular/core";
import { FoodItem } from "../models/food-item.model";
import { Category } from "../models/category.model";

@Injectable({
  providedIn: "root",
})
export class FoodService {
  private foodItems = signal<FoodItem[]>(this.getMockFoodItems());
  private categories = signal<Category[]>(this.getMockCategories());

  getFoodItems() {
    return this.foodItems.asReadonly();
  }

  getCategories() {
    return this.categories.asReadonly();
  }

  getFoodItemById(id: string): FoodItem | undefined {
    return this.foodItems().find((item) => item.id === id);
  }

  getFoodItemsByCategory(category: string): FoodItem[] {
    if (category.toLowerCase() === "all") return this.foodItems();
    return this.foodItems().filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  searchFoodItems(query: string): FoodItem[] {
    const lowerQuery = query.toLowerCase();
    return this.foodItems().filter(
      (item) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  }

  private getMockFoodItems(): FoodItem[] {
    return [
      {
        id: "1",
        name: "Margherita Pizza",
        description:
          "Classic pizza with tomato sauce, mozzarella, and fresh basil",
        price: 12.99,
        imageUrl: "https://via.placeholder.com/300x200?text=Margherita+Pizza",
        category: "Pizza",
        isAvailable: true,
        preparationTime: 20,
        rating: 4.5,
      },
      {
        id: "2",
        name: "Cheeseburger",
        description:
          "Juicy beef patty with cheddar cheese, lettuce, and tomato",
        price: 9.99,
        imageUrl: "https://via.placeholder.com/300x200?text=Cheeseburger",
        category: "Burgers",
        isAvailable: true,
        preparationTime: 15,
        rating: 4.7,
      },
      {
        id: "3",
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with Caesar dressing and croutons",
        price: 7.99,
        imageUrl: "https://via.placeholder.com/300x200?text=Caesar+Salad",
        category: "Salads",
        isAvailable: true,
        preparationTime: 10,
        rating: 4.3,
      },
      {
        id: "4",
        name: "Spaghetti Carbonara",
        description:
          "Pasta with bacon, eggs, parmesan cheese, and black pepper",
        price: 13.99,
        imageUrl: "https://via.placeholder.com/300x200?text=Carbonara",
        category: "Pasta",
        isAvailable: true,
        preparationTime: 25,
        rating: 4.8,
      },
      {
        id: "5",
        name: "Chocolate Cake",
        description: "Rich chocolate cake with chocolate ganache",
        price: 6.99,
        imageUrl: "https://via.placeholder.com/300x200?text=Chocolate+Cake",
        category: "Desserts",
        isAvailable: true,
        preparationTime: 5,
        rating: 4.9,
      },
    ];
  }

  private getMockCategories(): Category[] {
    return [
      { id: "1", name: "All", icon: "🍽️" },
      { id: "2", name: "Pizza", icon: "🍕" },
      { id: "3", name: "Burgers", icon: "🍔" },
      { id: "4", name: "Salads", icon: "🥗" },
      { id: "5", name: "Pasta", icon: "🍝" },
      { id: "6", name: "Desserts", icon: "🍰" },
    ];
  }
}
