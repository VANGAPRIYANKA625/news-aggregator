import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private baseUrl = 'http://192.168.239.224:8783/api/news';

  constructor(private http: HttpClient) {}

  getLiveNews(): Observable<any> {
    return this.http.get(`${this.baseUrl}/live`);
  }

  searchNews(keyword: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search?keyword=${keyword}`);
  }

  filterBySentiment(sentiment: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/sentiment/${sentiment}`);
  }

  filterByBias(bias: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/bias/${bias}`);
  }

  filterByTopic(topic: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/topic/${topic}`);
  }

  filterByCategory(category: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/category/${category}`);
  }
}
