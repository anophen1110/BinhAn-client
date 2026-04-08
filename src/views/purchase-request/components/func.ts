import { MODULECODE } from "@src/domain/constants"
import { IFDataPurchaseRequest } from "@src/domain/models/IPurchaseRequest"
import { IFDataPurchaseRequestDetail } from "@src/domain/models/IPurchaseRequestDetail"
import { getCurrentOrganizationId } from "@src/utility/Utils"

export const defaultValuesDetail: IFDataPurchaseRequestDetail = {
  stockQuantity: 0,
  quantity: 0,
  reservedQuantity: 0,
  plannedQuantity: 0,
  unitPrice: 0,
  quantityApproved: 0,
  amount: 0,
  amountExchange: 0,
  unitPriceExchange: 0,
  priorityLevel: 0,
  productId: undefined,
  productCode: undefined,
  productName: undefined,
  // deliveryDate: new Date(),
  currencyCode: 'VND',
  exchangeRate: 1,
  calculation: '*',
  note: ""
}
export const defaultValues: IFDataPurchaseRequest = {
  statusContract: 0,
  status: 0,
  isTransferProcess: false,
  code: '',
  arrayOrderCode: '',
  isAuto: false,
  totalAmount: 0,
  currencyCode: 'VND',
  currentProcess: 'Nháp',
  calculation: '*',
  exchangeRate: 1,
  typeWorkflow: 1,
  requestDate: new Date(),
  moduleCode: MODULECODE.PP,
  ListDetail: [defaultValuesDetail],
  organizationId: getCurrentOrganizationId(),
  files: []
}
