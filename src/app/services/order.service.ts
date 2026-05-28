import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseResponse } from '../model/base/base-response.model';
import { environment } from '../../environment/environment';

export interface CheckoutRequest {
  storyUuids: string[];
  recipientName: string;
  recipientEmail: string;
  paymentMethod: string;
}

export interface OrderConfirmationData {
  uuid: string;
  totalPrice: number;
  estimatedDelivery: string;
  recipientName: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly checkoutUrl = `${environment.baseUrl}/api/v1/order/checkout`;

  constructor(private http: HttpClient) {}

  checkout(request: CheckoutRequest): Observable<BaseResponse<OrderConfirmationData>> {
    return this.http.post<BaseResponse<OrderConfirmationData>>(this.checkoutUrl, request);
  }
}
