import { Component, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FoodService } from "../../core/services/food.service";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./home.component.html",
})
export class HomeComponent {
  private router = inject(Router);
  private foodService = inject(FoodService);

  categories = this.foodService.getCategories();
  featuredItems = this.foodService.getFoodItems();

  navigateToMenu(categoryName?: string): void {
    this.router.navigate(["/menu"], {
      queryParams: { category: categoryName },
    });
  }
}
