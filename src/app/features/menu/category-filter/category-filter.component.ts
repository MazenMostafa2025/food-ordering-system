import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Category } from "../../../core/models/category.model";

@Component({
  selector: "app-category-filter",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./category-filter.component.html",
})
export class CategoryFilterComponent {
  @Input({ required: true }) categories: Category[] = [];
  @Input() selectedCategory: string = "All";
  @Output() categorySelected = new EventEmitter<string>();

  selectCategory(category: string): void {
    this.categorySelected.emit(category);
  }
}
