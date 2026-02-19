import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-custom-statistics',
  templateUrl: './custom-statistics.component.html',
  styleUrl: './custom-statistics.component.scss',
  standalone: false
})
export class CustomStatisticsComponent {

  @Input() title: string = '';
  @Input() value: number | string | null = 0;

}
