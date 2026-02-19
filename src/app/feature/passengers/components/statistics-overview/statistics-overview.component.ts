import { Component, inject, OnInit } from '@angular/core';
import { StatisticsService } from '../../../../services/statistics.service';
import { Statistics } from '../../../../shared/models/statistics.data';

@Component({
  selector: 'app-statistics-overview',
  templateUrl: './statistics-overview.component.html',
  styleUrl: './statistics-overview.component.scss',
  standalone: false
})
export class StatisticsOverviewComponent implements OnInit {

  private statisticsService = inject(StatisticsService);
  public statictis : Statistics = {
    totalPassengers: 0,
    totalSurvivors: 0,
    totalDeaths: 0,
    survivalRate: 0,
    malePassengers: 0,
    femalePassengers: 0,
    maleSurvivors: 0,
    femaleSurvivors: 0,
    maleSurvivalRate: 0,
    femaleSurvivalRate: 0,
    firstClassPassengers: 0,
    secondClassPassengers: 0,
    thirdClassPassengers: 0,
    firstClassSurvivors: 0,
    secondClassSurvivors: 0,
    thirdClassSurvivors: 0
  };

  ngOnInit(): void {
    this.statictis = this.statisticsService.getAllComputedStatistics();
  }

}
