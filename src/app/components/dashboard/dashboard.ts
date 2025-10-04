import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClimateService } from '../../services/climate';
import { ClimateData } from '../../models/climate-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  climateData: ClimateData[] = [];
  filteredData: ClimateData[] = [];
  sortField: keyof ClimateData = 'id';
  sortDirection: 'asc' | 'desc' = 'desc';
  
  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;


  constructor(
    private climateService: ClimateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClimateData();
  }

  loadClimateData(): void {
    this.climateService.getClimateDataPaginated(
      this.currentPage, 
      this.pageSize, 
      this.sortField, 
      this.sortDirection
    ).subscribe({
      next: (response) => {
        this.filteredData = response.content;
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
        this.climateData = response.content; // For stats calculation
      },
      error: () => {
        this.filteredData = [];
        this.climateData = [];
        this.totalPages = 0;
        this.totalElements = 0;
      }
    });
  }

  reloadData(): void {
    this.loadClimateData();
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadClimateData();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadClimateData();
    }
  }

  sort(field: keyof ClimateData): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'desc';
    }
    this.currentPage = 0; // Reset to first page when sorting
    this.loadClimateData();
  }

  getAverageTemperature(): number {
    if (this.climateData.length === 0) return 0;
    const sum = this.climateData.reduce((acc, data) => acc + data.temperatura, 0);
    return sum / this.climateData.length;
  }

  getAverageHumidity(): number {
    if (this.climateData.length === 0) return 0;
    const sum = this.climateData.reduce((acc, data) => acc + data.humedad, 0);
    return sum / this.climateData.length;
  }

  getAveragePressure(): number {
    if (this.climateData.length === 0) return 0;
    const sum = this.climateData.reduce((acc, data) => acc + data.presion, 0);
    return sum / this.climateData.length;
  }

  getTotalRecords(): number {
    return this.totalElements;
  }

  goToHome(): void {
    this.router.navigate(['/']);
  }

  goToTemperatureAnalysis(): void {
    this.router.navigate(['/temperature-analysis']);
  }
}
