import { Component, OnInit } from '@angular/core';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrls: ['./news-list.component.scss']
})
export class NewsListComponent implements OnInit {
  newsList: any[] = [];

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.loadNews();
    setInterval(() => this.loadNews(), 120000);
  }

  loadNews() {
    this.newsService.getLiveNews().subscribe(data => {
      this.newsList = data;
    });
  }
}