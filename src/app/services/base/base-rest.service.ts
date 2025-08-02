import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseResponse } from '../../model/base/base-response.model';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export abstract class BaseRestService<T> {
  protected baseUrl = `${environment.baseUrl}/api/v1`;

  constructor(protected http: HttpClient) { }

  save(dto: T): Observable<BaseResponse<T>> {
    return this.http.post<BaseResponse<T>>(`${this.baseUrl}/save`, dto);
  }

  getAll(): Observable<BaseResponse<T[]>> {
    return this.http.get<BaseResponse<T[]>>(`${this.baseUrl}/list-all`);
  }


  getByUuid(uuid: string): Observable<BaseResponse<T>> {
    return this.http.post<BaseResponse<T>>(`${this.baseUrl}/get-by-uuid`, { uuid });
  }

  update(uuid: string, dto: T): Observable<BaseResponse<T>> {
    return this.http.put<BaseResponse<T>>(`${this.baseUrl}/update`, { uuid, dto });
  }

  delete(uuid: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete`, { body: { uuid } });
  }
}
