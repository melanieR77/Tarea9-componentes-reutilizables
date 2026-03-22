import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() value: string = '';
  @Input() label: string = '';
  @Input() progress: number = 0;
  @Input() isProgress: boolean = false;
}