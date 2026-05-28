import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseResponse } from '../../model/base/base-response.model';
import { SearchParams } from '../../model/base/search-params.model';
import { PageResponse } from '../../model/base/page-response.model';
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

  search(params: SearchParams): Observable<BaseResponse<PageResponse<T>>> {
    let httpParams = new HttpParams()
      .set('minPrice', params.minPrice)
      .set('maxPrice', params.maxPrice)
      .set('minCharacters', params.minCharacters)
      .set('page', params.page)
      .set('size', params.size);

    if (params.type) {
      httpParams = httpParams.set('type', params.type);
    }
    if (params.sort) {
      httpParams = httpParams.set('sort', params.sort);
    }

    return this.http.get<BaseResponse<PageResponse<T>>>(`${this.baseUrl}/search`, { params: httpParams });
  }

  getByUuid(uuid: string): Observable<BaseResponse<T>> {
    return this.http.post<BaseResponse<T>>(`${this.baseUrl}/get-by-uuid`, { uuid });
  }

  getByUuidRest(uuid: string): Observable<BaseResponse<T>> {
    return this.http.get<BaseResponse<T>>(`${this.baseUrl}/${uuid}`);
  }

  update(uuid: string, dto: T): Observable<BaseResponse<T>> {
    return this.http.put<BaseResponse<T>>(`${this.baseUrl}/update`, { uuid, dto });
  }

  delete(uuid: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete`, { body: { uuid } });
  }
}
