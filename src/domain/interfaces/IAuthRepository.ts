import { User } from 'oidc-client'

export interface IAuthRepository {
  login(userLoginInfo: any) : Promise<any>
  isAuthenticated(): boolean
  setSession(authResult:User) : void
  clearSession():Promise<void>
  checkExpirity(token:any):Promise<any>
}
