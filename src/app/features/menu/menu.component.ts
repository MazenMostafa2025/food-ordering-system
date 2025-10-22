import { Component, inject, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FoodService } from "../../core/services/food.service";
import { FoodCardComponent } from "./food-card/food-card.component";
import { CategoryFilterComponent } from "./category-filter/category-filter.component";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-menu",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FoodCardComponent,
    CategoryFilterComponent,
  ],
  templateUrl: "./menu.component.html",
})
export class MenuComponent {
  private foodService = inject(FoodService);
  private route = inject(ActivatedRoute);

  categories = this.foodService.getCategories();
  selectedCategory = signal<string>("All");
  searchQuery = signal<string>("");

  constructor() {
    // Listen for query param changes
    this.route.queryParamMap.subscribe((params) => {
      const category = params.get("category");
      if (category) {
        this.selectedCategory.set(category);
      }
    });
  }

  filteredItems = computed(() => {
    let items = this.foodService.getFoodItemsByCategory(
      this.selectedCategory()
    );

    const query = this.searchQuery().trim();
    if (query) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    return items;
  });

  onCategorySelected(category: string): void {
    this.selectedCategory.set(category);
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }
}
