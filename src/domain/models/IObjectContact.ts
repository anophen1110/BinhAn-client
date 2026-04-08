export interface IFDataObjectContact{
  id?: string | undefined;
  rowId?: string | undefined;
  objectId?: string | undefined;
  vendorId?: string | undefined
  gender?: number | undefined;
  facebook?: string | undefined;
  tags?: any | undefined;
  address?: string | undefined;
  name?: string | undefined;
  jobTitle?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  note?: string | undefined;
  status?: number | undefined
  default?: boolean | undefined;
  displayOrder?: number | undefined;
}
export interface IFDataObjectWorkProcess{
  id?: string | undefined;
  objectId?: string | undefined;
  title?: string | undefined;
  description?: string | undefined;
  sortOrder?: number | undefined;
  status?: number | undefined;
}
