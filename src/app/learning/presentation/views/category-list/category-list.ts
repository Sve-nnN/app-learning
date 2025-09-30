import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatError } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { LearningStore } from '../../../application/application.store';

@Component({
  selector: 'app-category-list',
  imports: [
    MatTableModule, MatButton, MatError, MatProgressSpinner
  ],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css'
})
export class CategoryList {
  readonly store = inject(LearningStore);
  protected router = inject(Router);
  displayedColumns: string[] = ['id', 'name', 'actions'];
  editCategory(id: number) {
    this.router.navigate(['/learning/categories/edit', id]).then();
  }
  deleteCategory(id: number) {
    this.store.deleteCategory(id);
  }
}
