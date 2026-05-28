import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  uuid: string;
  name: string;
  price: number;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'cart_items';
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadCartFromStorage());
  cartItems$ = this.cartItemsSubject.asObservable();

  private loadCartFromStorage(): CartItem[] {
    const data = localStorage.getItem(this.cartKey);
    return data ? JSON.parse(data) : [];
  }

  private saveCartToStorage(items: CartItem[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(items));
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  addToCart(item: CartItem) {
    const items = this.getCartItems();
    if (!items.some(i => i.id === item.id)) {
      items.push(item);
      this.cartItemsSubject.next(items);
      this.saveCartToStorage(items);
    }
  }

  removeFromCart(id: number) {
    const items = this.getCartItems().filter(i => i.id !== id);
    this.cartItemsSubject.next(items);
    this.saveCartToStorage(items);
  }

  clearCart() {
    this.cartItemsSubject.next([]);
    this.saveCartToStorage([]);
  }

  getCartCount(): number {
    return this.getCartItems().length;
  }

  getCartTotal(): number {
    return this.getCartItems().reduce((sum, item) => sum + item.price, 0);
  }
}
