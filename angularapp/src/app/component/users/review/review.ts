import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './review.html',
  styleUrls: ['./review.css']
})
export class Review {
  reviews = [
    { name: 'John Doe', rating: 5, comment: 'Amazing experience, highly recommend!' },
    { name: 'Jane Smith', rating: 4, comment: 'Very comfortable stay, will come again.' }
  ];

  newReview = {
    name: '',
    rating: 0,
    comment: ''
  };

  submitReview() {
    if (this.newReview.name && this.newReview.rating && this.newReview.comment) {
      this.reviews.push({ ...this.newReview });
      this.newReview = { name: '', rating: 0, comment: '' }; // clear form
    } else {
      alert('Please fill all fields');
    }
  }
}
