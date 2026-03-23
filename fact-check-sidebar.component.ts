import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-fact-check-sidebar',
  templateUrl: './fact-check-sidebar.component.html',
  styleUrls: ['./fact-check-sidebar.component.scss']
})
export class FactCheckSidebarComponent {
  @Input() factCheck: string = "ℹ️ Not Verified";
}