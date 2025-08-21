import { Inject, Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { Router } from '@angular/router';
import { HTTP_CLIENT, IHttpClient } from '../models/httpclient.model';
import { ICredentials } from '../models/credentials.model';
import { ILoginRequest } from '../models/login-request.model';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    @Inject(HTTP_CLIENT) private httpService: IHttpClient,
    private tokenService: TokenService, 
    private router: Router
  ) { }
  isAuthenticated() : boolean 
  {
    return !!this.tokenService.get()?.token;
  }
  login(credentials: ILoginRequest)
  {
    return this.httpService.post<ICredentials>("/auth/login",credentials)
      .pipe(
        tap(response=>{
          this.setLogin(
            response.token as string,
            response.refreshToken as string
          );
        }),
        map((response)=>{
          return { token: response.token, refreshToken: response.refreshToken }
        })
      )
  }
  setLogin(token:string, refresh:string)
  {
    this.tokenService.set(token,refresh);
  }
  logout()
  {
    this.tokenService.clear();
    this.router.navigateByUrl("/");
  }
}
