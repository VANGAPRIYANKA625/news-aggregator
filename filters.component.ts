import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html'
})
export class FiltersComponent {
  @Output() sentiment = new EventEmitter<string>();
  @Output() bias = new EventEmitter<string>();
  @Output() topic = new EventEmitter<string>();

  filterSentiment(s: string) { this.sentiment.emit(s); }
  filterBias(b: string) { this.bias.emit(b); }
  filterTopic(t: string) { this.topic.emit(t); }
}
