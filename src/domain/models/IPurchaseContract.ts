import { IFileResponse } from "./IFileResponse"
import { IFDataPurchaseContractDetail } from "./IPurchaseContractDetail"
import { IFDataRefDocument } from "./IRefDocument"

export interface IFDataPurchaseContract {
    module:string,
    organizationId?: string | undefined,
    id?: string | undefined,
    code?: string | undefined;
    name?: string | undefined;
    type: number | undefined;
    parentId?: string | undefined;
    parentCode?: string | undefined;
    contractType?: number | undefined;
    contractTypeId?: string | undefined;
    contractTypeCode?: string | undefined;
    contractTypeName?: string | undefined;
    form?: number | undefined,
    abstractText?: string | undefined,
    currencyId?: string | undefined,
    paymentTermId?: string | undefined;
    paymentTermName?: string | undefined;
    currencyCode?: string | undefined,
    currencyName?: string | undefined,
    exchangeRate?: number | undefined,
    calculation?: string | undefined,
    taxCode?: string | undefined,
    vendorId?: string| undefined,
    vendorCode?: string | undefined,
    vendorName?: string | undefined,
    vendorContactId?: string | undefined,
    vendorContactName?: string | undefined,
    vendorAddressId?: string | undefined,
    vendorAddress?: string | undefined,
    signDate?: Date | undefined,
    employeeId?: string | undefined,
    employeeCode?: string | undefined,
    employeeName?: string | undefined,
    workflowId?: string | undefined,
    addressId?: string | undefined,
    startDate?: Date | undefined,
    endDate?: Date | undefined,
    dateFilter?: any[] | undefined,
    effectDate?: any[] | undefined,
    poNumber?:string
    departurePortId?: string | undefined,
    destinationPortId?: string | undefined,
    eTD?: Date | undefined,
    eTA?: Date | undefined,
    lastDeliveryDate?: Date | undefined,
    importMethodId?: string | undefined,
    incotermId?: string | undefined,
    paymentMethodId?: string | undefined,
    address?: string | undefined,
    paymentDate?: Date | undefined,
    deliveryDate?: Date | undefined,
    representative?: string | undefined,
    reference?: string | undefined,
    shippingAddressId?: string | undefined,
    amount?: number | undefined,
    amountNoTaxExchange?: number | undefined,
    totalAmount?: number | undefined,
    totalAmountExchange?: number | undefined,
    amountLiquidation?: number | undefined,
    amountLiquidationExchange?: number | undefined,
    reason?: string | undefined,
    note?: string | undefined,
    contractTermId?: string | undefined,
    contractTermName?: string | undefined,
    contractTermContent?: string | undefined,
    status?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
    ListDetail?: IFDataPurchaseContractDetail[], 
    ListDeleteDetail?: IFDataDelete[],
    isAuto: number | undefined;
    moduleCode?: string | undefined;
    country?: string | undefined,
    province?: string | undefined,
    district?: string | undefined,
    ward?: string | undefined,
    contactVendorId?: string
    addressCombination?: string
    fromOrderCode?: string
    fromOrderId?: string
    valueLiquidation?: number
    valueImplemented?: number
    valuePaid?: number
    isBeforeUsingSoftware?: boolean
    liquidationDate?: Date
    liquidationReason?: string
    discountType?: number
    priceListId?: string | undefined,
    files?: IFileResponse[]
    distributionType: number
    discountPercent?:number
    discountValue: number
    amountDiscount: number //Tổng tiền Chiết khấu
    amountNoTax: number //Tổng tiền đơn chưa thuế
    amountTax: number //Tổng tiền thuế
    amountTotal: number //Tổng tiền gồm thuế
    amountPaid: number //đã thanh toán
    discountPurchaseAmount: number // giảm giá hàng mua
    amountReturn: number // trả lại hàng mua
    amountRefund: number //hoàn tiền
    amountRemaing: number // còn lại
    purchaseForm?: number,
    objectDeclareTax?: string | undefined,
    objectDeclareTaxName?: string | undefined,
    paymentUnitId?: string | undefined,
    paymentUnitName?: string | undefined,
    accountNumber?: string | undefined,
    bankId?: string | undefined,
    bankCode?: string | undefined,
    bankName?: string | undefined,
    bankBranch?: string | undefined,
    purchaseEmployeeId?: string | undefined,
    purchaseEmployeeCode?: string | undefined,
    purchaseEmployeeName?: string | undefined,
    representedPurchaseId?: string | undefined,
    representedPurchase?: string | undefined,
    representedSaleId?: string | undefined,
    representedSale?: string | undefined,
    approveComment?: string | undefined,
    fromOrder?: string | undefined,
    refDocument: IFDataRefDocument[] // tham chiếu
    decimalField10?: number // TỔng chi phí mua hàng
    textField1?: string // Loại phân bổ chi phí
    textField2?: string // 
    optionSaleOrderProduct?: any[]
}
export interface IFResponseListPurchaseContractApi {
    items: IFDataPurchaseContract[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}
export interface IGetItemRq {
    id: string;
    screen?: string;
  }
export interface IProcessRequest {
    id?:string
    status: number,
    approveComment?: string
}