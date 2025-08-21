import { Injectable } from '@angular/core';
import { IHttpClient } from '../models/httpclient.model';
import { map, Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class HttpAdapterService implements IHttpClient
{
    private readonly BASEURL = environment.url_api;
    
    constructor(private http: HttpClient){}
    get<T>(endpoint: string, options?: any): Observable<any> {
        return this.http.get<T>(`${this.BASEURL}${endpoint}`, {
            ...options,
            observe: 'body'
        });
    }
    post<T>(endpoint: string, body: any, options?: any): Observable<T> {
        return (this.http.post<T>(`${this.BASEURL}${endpoint}`, body, {
           ...options,
            observe: 'response'
        }) as Observable<HttpResponse<T>>).pipe(
            map((res: HttpResponse<T>) => {
                if (res.body === null) {
                    throw new Error(`Response body is null for POST ${endpoint}. Status: ${res.status}`);
                }
                return res.body;
            })
        ) as Observable<T>;
    }
    put<T>(endpoint: string, body: any, options?: any): Observable<T> {
        return (this.http.put<T>(`${this.BASEURL}${endpoint}`, body, {
            ...options,
            observe: 'response'
        }) as Observable<HttpResponse<T>>).pipe(
            map((res: HttpResponse<T>) => {
                if (res.body === null)
                    throw new Error(`Response body is null for PUT ${endpoint}. Status: ${res.status}`);
                return res.body;
            })
        ) as Observable<T>;
    }

    delete<T>(endpoint: string, options?: any): Observable<T> {
        return (this.http.delete<T>(`${this.BASEURL}${endpoint}`, {
            ...options,
            observe: 'response'
        }) as Observable<HttpResponse<T>>).pipe(
            map((res: HttpResponse<T>) => {
                if (res.body === null)
                    return {} as T;
                return res.body;
            })
        ) as Observable<T>;
    }
    
}