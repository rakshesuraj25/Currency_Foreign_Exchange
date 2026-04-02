import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Loader } from '../../shared-module/components/loader/loader';
import { SnackBar } from '../snack-bar/snack-bar';
import { ResponseHandler } from '../../handlers/Response-handler';
import { tap, catchError, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Http {
  apiURL: any;
  headers = {
    'Content-Type': 'application/json',
  };
  constructor(private http:HttpClient,@Inject('Environment') private env: any, private snackbar:SnackBar, private loading:Loader) {
    this.apiURL = env.apiURL;
  }

  public getRequestOptionArgs(){
    const headers=new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return headers;
  }

  public get<T>(url:string, requestType:string, handler: ResponseHandler<T>): void{
    this.http.get<T>(this.apiURL + url, {headers: this.getRequestOptionArgs()})
      .pipe(tap((response: T) => this.handleResponse(response, requestType, handler)),
        catchError ((error: HttpErrorResponse)=> this.handleError(error, requestType, handler))
      )
      .subscribe();
  }

  private handleResponse<T>(response: T, requestType: string, handler: ResponseHandler<T>): void {
    if((response as any).result){
      handler.onSuccess(response, requestType);
    } else {
      handler.onFail(response, requestType);
    }
  }
}
