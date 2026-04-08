export interface IFDataTaxCategory{
   id: string,
   code: string,
   name: string,
   rate: number
}
export interface ITaxCategoryGetOptionRequest{
  $status: number
  $keyword?: string
}
