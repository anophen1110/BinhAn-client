export interface IDashboardRequest{
    StartDate?: Date
    EndDate?: Date
    Currency?: string
    OrganizationId?: string
    Year?: number
    Quarter?: number
    EvaluationsType?: number
    Month?: number
    Type?: string
    TypeDashboard?: string
    JData?: string
}

export interface IUpdateAction {
    Action: string
    Screen: string
    JData?: string
    JDetail?: string
}
export interface IGetData {
  JData: string,
  Type: string
  N: string
  S: string
}