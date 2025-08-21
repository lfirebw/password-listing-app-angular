import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";

export interface IHttpClient
{
  get<T>(endpoint: string, options?: any): Observable<T>;
  post<T>(endpoint: string, body: any, options?: any): Observable<T>;
  put<T>(endpoint: string, body: any, options?: any): Observable<T>;
  delete<T>(endpoint: string, options?: any): Observable<T>;
}

export const HTTP_CLIENT = new InjectionToken<IHttpClient>("HTTP_CLIENT")