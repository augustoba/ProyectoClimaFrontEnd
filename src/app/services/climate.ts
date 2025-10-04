import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ClimateData } from '../models/climate-data';
import { PaginatedResponse } from '../models/paginated-response';

@Injectable({ providedIn: 'root' })
export class ClimateService {
  private readonly baseUrl = '/api/lecturas';

  constructor(private http: HttpClient) {}

  getClimateData(): Observable<ClimateData[]> {
    return this.http.get<ClimateData[]>(this.baseUrl).pipe(
      map(items => items.map(item => {
        let parsedFecha: Date | null = null;
        if (item && (item as any).fecha !== undefined && (item as any).fecha !== null) {
          const raw = (item as any).fecha as any;
          parsedFecha = typeof raw === 'number' ? new Date(raw) : new Date(raw);
        }
        return {
          ...item,
          fecha: parsedFecha
        } as ClimateData;
      }))
    );
  }

  getClimateDataPaginated(
    page: number = 0,
    size: number = 10,
    sortBy: string = 'id',
    direction: 'asc' | 'desc' = 'desc'
  ): Observable<PaginatedResponse<ClimateData>> {
    const params = new HttpParams()
      .set('pagina', page.toString())
      .set('tamaño', size.toString())
      .set('ordenarPor', sortBy)
      .set('direccion', direction);

    return this.http.get<PaginatedResponse<any>>(`${this.baseUrl}/paginado-ordenado`, { params }).pipe(
      map(response => ({
        ...response,
        content: response.content.map(item => {
          let parsedFecha: Date | null = null;
          if (item && item.fecha !== undefined && item.fecha !== null) {
            const raw = item.fecha;
            parsedFecha = typeof raw === 'number' ? new Date(raw) : new Date(raw);
          }
          return {
            ...item,
            fecha: parsedFecha
          } as ClimateData;
        })
      }))
    );
  }
}
