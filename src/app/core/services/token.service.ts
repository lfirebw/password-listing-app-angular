import { Injectable } from '@angular/core';
import { ICredentials } from '../models/credentials.model';

const TOKEN_KEY = 'pl_token';
const REFRES_TOKEN_KEY = 'pl_refresh_token';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  constructor() { }
  get() : ICredentials | null
  {
    return {
      token: sessionStorage.getItem(TOKEN_KEY),
      refreshToken: sessionStorage.getItem(REFRES_TOKEN_KEY)
    };
  }
  set(token: string,refresh:string) : void
  {
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(REFRES_TOKEN_KEY, refresh);
  }
  clear() : void
  {
    sessionStorage.removeItem(REFRES_TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  }
}
