import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Dream } from '../model/dream-model/dream.model';
import { BaseRestService } from './base/base-rest.service';

@Injectable({
  providedIn: 'root'
})
export class DreamService extends BaseRestService<Dream> {
  constructor(http: HttpClient) {
    super(http);
    this.baseUrl += '/dream';
  }
}
