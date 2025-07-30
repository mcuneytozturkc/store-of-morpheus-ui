import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseRestService } from './base/base-rest.service';
import { Tale } from '../model/tale-model/tale.model';

@Injectable({
  providedIn: 'root'
})
export class TaleService extends BaseRestService<Tale> {
  constructor(http: HttpClient) {
    super(http);
    this.baseUrl += '/tale';
  }
}
