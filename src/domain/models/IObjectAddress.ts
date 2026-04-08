export interface IFDataObjectAddress {
  id?: string | undefined
  rowId?: string | undefined
  objectId?: string | undefined
  vendorId?: string | undefined
  type?: number
  name?: string | undefined
  country?: string | undefined
  province?: string | undefined
  district?: string | undefined
  ward?: string | undefined
  address?: string | undefined
  email?: string | undefined
  phone?: string | undefined
  zipCode?: string | undefined
  billingDefault?: boolean | undefined
  shippingDefault?: boolean | undefined
  note?: string | undefined
  status?: number | undefined
  displayOrder?: number | undefined
  optionProvince?: any[]
  optionDistrict?: any[]
  optionWard?: any[]
    countryCode?: string
    provinceCode?: string
    districtCode?: string
    wardCode?: string
}
