import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseResponse } from '../model/base/base-response.model';
import { environment } from '../../environment/environment';
import { Dream } from '../model/dream-model/dream.model';
import { Nightmare } from '../model/nightmare-model/nightmare.model';
import { Tale } from '../model/tale-model/tale.model';

export interface AuthorRegisterRequest {
  penName: string;
  bio?: string;
  avatarEmoji?: string;
  contactEmail?: string;
}

export interface AuthorData {
  uuid: string;
  penName: string;
  bio?: string;
  avatarEmoji?: string;
  contactEmail?: string;
  totalSales: number;
}

export interface AuthorStoriesData {
  dreams: Dream[];
  nightmares: Nightmare[];
  tales: Tale[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthorService {
  private readonly baseUrl = `${environment.baseUrl}/api/v1/author`;

  constructor(private http: HttpClient) {}

  register(request: AuthorRegisterRequest): Observable<BaseResponse<AuthorData>> {
    return this.http.post<BaseResponse<AuthorData>>(`${this.baseUrl}/register`, request);
  }

  getProfile(uuid: string): Observable<BaseResponse<AuthorData>> {
    return this.http.get<BaseResponse<AuthorData>>(`${this.baseUrl}/${uuid}`);
  }

  getStories(uuid: string): Observable<BaseResponse<AuthorStoriesData>> {
    return this.http.get<BaseResponse<AuthorStoriesData>>(`${this.baseUrl}/${uuid}/stories`);
  }
}
