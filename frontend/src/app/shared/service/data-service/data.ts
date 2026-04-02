import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Data {
  getAuthToken(){
    return localStorage.getItem('authToken') || null;
  }
}
