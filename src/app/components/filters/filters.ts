import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIES } from '../../constants/app.constants';

@Component({
  selector: 'app-filters',
  imports: [FormsModule],
  templateUrl: './filters.html',
  styleUrl: './filters.css'
})
export class FiltersComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() categoryChange = new EventEmitter<string>();

  categories = CATEGORIES;
  searchQuery = '';
  selectedCategory = 'all';

  onSearchChange(): void {
    this.searchChange.emit(this.searchQuery);
  }

  onCategoryChange(): void {
    this.categoryChange.emit(this.selectedCategory);
  }
}
