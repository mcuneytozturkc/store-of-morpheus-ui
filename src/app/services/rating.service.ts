import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseResponse } from '../model/base/base-response.model';
import { environment } from '../../environment/environment';

export interface RatingRequest {
  storyUuid: string;
  storyType: string;
  stars: number;
  comment?: string;
  reviewerNickname: string;
}

export interface RatingData {
  uuid: string;
  storyUuid: string;
  storyType: string;
  stars: number;
  comment?: string;
  reviewerNickname: string;
  creationDate?: string;
}

export interface RatingSummary {
  average: number;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class RatingService {
  private readonly baseUrl = `${environment.baseUrl}/api/v1/rating`;

  constructor(private http: HttpClient) {}

  submit(request: RatingRequest): Observable<BaseResponse<RatingData>> {
    return this.http.post<BaseResponse<RatingData>>(`${this.baseUrl}/submit`, request);
  }

  getByStory(storyUuid: string): Observable<BaseResponse<RatingData[]>> {
    return this.http.get<BaseResponse<RatingData[]>>(`${this.baseUrl}/story/${storyUuid}`);
  }

  getSummary(storyUuid: string): Observable<BaseResponse<RatingSummary>> {
    return this.http.get<BaseResponse<RatingSummary>>(`${this.baseUrl}/story/${storyUuid}/summary`);
  }
}
