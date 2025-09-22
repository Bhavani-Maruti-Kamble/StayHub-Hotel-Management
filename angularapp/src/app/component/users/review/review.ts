import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-review',
  standalone: true,               // ✅ Make it standalone
  templateUrl: './review.html',
  styleUrls: ['./review.css'],
imports: [CommonModule, FormsModule]          // ✅ Import FormsModule for ngModel
})
export class Review {
  reviewerName: string = '';
  rating: number = 0;
  comment: string = '';

  ratings: number[] = [1, 2, 3, 4, 5];

  submitReview() {
    if (this.reviewerName && this.rating && this.comment) {
      alert(`Thank you ${this.reviewerName} for your review!`);
      // Clear form
      this.reviewerName = '';
      this.rating = 0;
      this.comment = '';
    } else {
      alert('Please fill all fields.');
    }
  }
}
