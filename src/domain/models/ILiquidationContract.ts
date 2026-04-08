export interface ILiquidationContract {
    id?:string
    liquidationReason?: string,
    valueLiquidation: number,
    liquidationDate?: Date
}