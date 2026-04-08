export interface IPaymentPlan {
    id?: string,
    purchaseOrderId: string,
    typePayment: number,
    date?: Date,
    percent?: number
    amount?:number
    amountQd?:number
    note?: string
}
