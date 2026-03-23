import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'personalized-news';

  // Placeholder event handlers
  onSearch(query: string) {
    console.log('Search query:', query);
  }

  onSentimentFilter(sentiment: string) {
    console.log('Sentiment filter:', sentiment);
  }

  onBiasFilter(bias: string) {
    console.log('Bias filter:', bias);
  }

  onTopicFilter(topic: string) {
    console.log('Topic filter:', topic);
  }
}