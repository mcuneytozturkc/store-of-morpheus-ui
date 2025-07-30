import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseRestService } from './base/base-rest.service';
import { Nightmare } from '../model/nightmare-model/nightmare.model';

@Injectable({
  providedIn: 'root'
})
export class NightmareService extends BaseRestService<Nightmare> {
  constructor(http: HttpClient) {
    super(http);
    this.baseUrl += '/nightmare';
  }
}
