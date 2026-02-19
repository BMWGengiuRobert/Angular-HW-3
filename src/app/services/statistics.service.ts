import { Injectable } from "@angular/core";
import { TITANIC_PASSENGERS } from "../shared/titanic-data";
import { PassengerData } from "../shared/models/titanic-data.model";
import { Statistics } from "../shared/models/statistics.data";

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

    private passengers: PassengerData[] = TITANIC_PASSENGERS;

    getTotalPassengers(): number {
        return this.passengers.length;
    }

    getTotalSurvivors(): number {
        return this.passengers.filter(p => p.survived).length;
    }

    getTotalDeaths(): number {
        return this.passengers.filter(p => !p.survived).length;
    }

    getSurvivalRate(): number {
        const totalPassengers = this.getTotalPassengers();
        const totalSurvivors = this.getTotalSurvivors();
        return totalPassengers > 0 ? (totalSurvivors / totalPassengers) : 0;
    }

    getMalePassengers(): number {
        return this.passengers.filter(p => p.sex === 'male').length;
    }

    getFemalePassengers(): number {
        return this.passengers.filter(p => p.sex === 'female').length;
    }

    getMaleSurvivors(): number {
        return this.passengers.filter(p => p.sex === 'male' && p.survived).length;
    }
    
    getFemaleSurvivors(): number {
        return this.passengers.filter(p => p.sex === 'female' && p.survived).length;
    }

    getMaleSurvivalRate(): number {
        const malePassengers = this.getMalePassengers();
        const maleSurvivors = this.getMaleSurvivors();
        return malePassengers > 0 ? (maleSurvivors / malePassengers) : 0;
    }

    getFemaleSurvivalRate(): number {
        const femalePassengers = this.getFemalePassengers();
        const femaleSurvivors = this.getFemaleSurvivors();  
        return femalePassengers > 0 ? (femaleSurvivors / femalePassengers) : 0;
    }

    getFirstClassPassengers(): number {
        return this.passengers.filter(p => p.pclass === 1).length;
    }

    getSecondClassPassengers(): number {
        return this.passengers.filter(p => p.pclass === 2).length;
    }

    getThirdClassPassengers(): number {
        return this.passengers.filter(p => p.pclass === 3).length;
    }

    getFirstClassSurvivors(): number {
        return this.passengers.filter(p => p.pclass === 1 && p.survived).length;
    }

    getSecondClassSurvivors(): number {
        return this.passengers.filter(p => p.pclass === 2 && p.survived).length;
    }

    getThirdClassSurvivors(): number {
        return this.passengers.filter(p => p.pclass === 3 && p.survived).length;
    }

    getAllComputedStatistics() : Statistics {
        return {
            totalPassengers: this.getTotalPassengers(),
            totalSurvivors: this.getTotalSurvivors(),
            totalDeaths: this.getTotalDeaths(),
            survivalRate: this.getSurvivalRate(),
            malePassengers: this.getMalePassengers(),
            femalePassengers: this.getFemalePassengers(),
            maleSurvivors: this.getMaleSurvivors(),
            femaleSurvivors: this.getFemaleSurvivors(),
            maleSurvivalRate: this.getMaleSurvivalRate(),
            femaleSurvivalRate: this.getFemaleSurvivalRate(),
            firstClassPassengers: this.getFirstClassPassengers(),
            secondClassPassengers: this.getSecondClassPassengers(),
            thirdClassPassengers: this.getThirdClassPassengers(),
            firstClassSurvivors: this.getFirstClassSurvivors(),
            secondClassSurvivors: this.getSecondClassSurvivors(),
            thirdClassSurvivors: this.getThirdClassSurvivors(),
        };
    }

}