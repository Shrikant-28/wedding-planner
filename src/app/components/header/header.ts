import { Component, Input } from '@angular/core';
import { ProgressInfo } from '../../models/task.model';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  @Input() progress: ProgressInfo = { completed: 0, total: 0, percentage: 0 };
}
