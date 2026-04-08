export interface IFDataBinLocationLog {
    id:string | undefined
    type:number | undefined
    productItemListId: string | undefined
    warehouseId:string | undefined
    warehouseCode:string | undefined
    warehouseName:string | undefined
    areaId:string | undefined
    areaCode:string | undefined
    areaName:string | undefined
    shelfId:string | undefined
    shelfCode:string | undefined
    shelfName:string | undefined
    locationId:string | undefined
    locationCode:string | undefined
    locationName:string | undefined
    fromLocationId:string | undefined
    fromLocationCode:string | undefined
    fromLocationName:string | undefined
    waveSorting: string | undefined
    status: number | undefined
    putStatus: number | undefined
    productId:string | undefined
    productCode:string | undefined
    productName:string | undefined
    productImage?:string | undefined
    sku:string | undefined
    gtin:string | undefined
    origin:string | undefined
    unitType:string | undefined
    orderId?: string | undefined
    orderCode?: string | undefined
    poNumber?: string | undefined
    poNumberId?: string | undefined
    unitCode:string | undefined
    unitName:string | undefined
    subUnitCode?:string
    subUnitName?:string
    unitRate?: number
    lotNumber:string | undefined
    expireDate?: Date | undefined
    customerName:string | undefined
    customerId:string | undefined
    customerCode:string | undefined
    quantity:number
    quantityRequest?:number | undefined
    quantityRemaining?:number | undefined
    decimalField1?:number | undefined
    decimalField2?:number | undefined
    note:string | undefined,
    isSpec?: boolean,
    selectedIndex?: number,
    specification: string | undefined
    specificationCode1?: string | undefined
    specificationCode2?: string | undefined
    specificationCode3?: string | undefined
    specificationCode4?: string | undefined
    specificationCode5?: string | undefined
    specificationCode6?: string | undefined
    specificationCode7?: string | undefined
    specificationCode8?: string | undefined
    specificationCode9?: string | undefined
    specificationCode10?: string | undefined,
    productItemName?: string | undefined,
    productItemId?: string | undefined 
    rowId?: string 
    productSpeciesKindId?: string
    productSpeciesKindName?: string
    productType?: string
    productInformation?: any
    /**
    * Khối lượng/Bước cấp
    */
    weightStep?: string
    /**
     * Khối lượng DC
     */
    weightDc?: string
    /**
     * Khối lượng / Cuộn
     */
    weightCoil?: string
    /**
     * Khối lượng
     */
    weightText?: string
    /**
     * Dài
     */
    lengthText?: string
    /**
     * Rộng
     */
    widthText?: string
    /**
     * Dày / Cao, Dày
     */
    heightText?: string
    /**
     * Tiêu chí kiểm tra ngoại quan IQC
     */
    step?: string
    /**
     * Mô tả
     */
    description?: string
    /**
     * Quản lý theo bộ
     */
    isSet?: boolean
    /**
     * Đường kính quả sa
     */
    diameterQs?: string
    /**
     * Rãnh quả sa
     */
    grooveQs?: string
    /**
     * Đường kính rô
     */
    diameterRo?: string
    /**
     * Số rãnh rô
     */
    grooveRo?: string
    /**
     * Đường kính trục rô
     */
    diameterAxisRo?: string
    /**
     * Bước xoắn
     */
    pitch?: string
    /**
     * Chém cạnh
     */
    chamfer?: string
    /**
     * Góc xoắn
     */
    helixAngle?: string
    version?: string
    size?: string
    isRequireSubUnit?: boolean
    subQuantity: number
    expectedDelivery?: any[]
    expectedDeliveryId?: string
    optionUnit?: any[]
    optionUnitQd?: any[]
    columnNumber?: number
    deliveryDate: Date
    invoiceNumber?: string
    invoiceDate?: Date
    quantityRemain?: number
    weight?: number
    rate: number
    ratePO: number
    unitPrice?: number
    unitPricePerQuantity?: number
    unitPricePO: number
    exchangeRate: number
    calculation: string
    amount: number
    calQuantity?: string
    columnText17: number
  }