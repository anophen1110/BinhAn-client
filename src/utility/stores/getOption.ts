import { ISelectDefault } from "@src/domain/models"
import { useConfig } from "@src/redux/po/config/hook"
import { isStringNullOrEmpty } from "../hooks/isNullOrUndefined"

export type nameOption = 
| 'LOAI_CHIET_KHAU'
| 'TRANG_THAI_DUYET'
| 'HINH_THUC_MUA'
| 'GIOI_TINH'
| 'HINH_THUC_NHAP_KHO'
| 'QUY_TRINH_DUYET'
| 'TRANG_THAI_HOP_DONG'
| 'LOAI_NCC'
| 'LOAI_PHAM_VI'
| 'TRANG_THAI_DAT_HANG'
| 'TRANG_THAI_SU_DUNG'
| 'MUC_DO_UU_TIEN'
| 'TRANG_THAI_THANH_TOAN'
| 'OPTION_FREEZE'
| 'TABLE_TYPE'
| 'DANH_SACH_LOAI_DU_LIEU_SQL'
| 'TRANG_THAI_DE_XUAT'
| 'TRANG_THAI_TAO_DON'
| 'PHUONG_THUC_DONG_HANG'
| 'TRANG_THAI_KIEM_TRA'
| 'TRANG_THAI_YCSX'
| 'LOAI_TEMPLATE_COLUMN'
| 'OPTION_CHA_CON'
| 'OPTION_TEXTALIGN'
| ''
| 'TRANG_THAI_YCKT'
| 'LOAI_DE_NGHI'
| 'TRANG_THAI'
| 'TRANG_THAI_SUA_HUY'
| 'LY_DO_SUA_HUY'
| 'LOAI_HOP_DONG'
| 'LOAI_DOI_TUONG'
| 'TRANG_THAI_HOAN_UNG'
| 'LOAI_PHAN_BO_CHI_PHI'
| 'ASG_TRANG_THAI_DUYET_PURCHASEORDER'
| 'TypePaymentPlan'
| 'ASG_TYPE_PROFESSION'
| 'TRANG_THAI_HANG_VE'
| 'OPTION_TYPE_REQUEST'
| 'TRANG_THAI_DANH_GIA'
| 'KY_DANH_GIA_NCC'
| 'TRANG_THAI_HIEU_LUC'
| 'TYPE_PAYMENT'
| 'Option_StatusQuote'
| 'Options_StatusYCBG'
| 'CheckProgressStatus'
| 'STATUS_ADVANCE'
| 'OPTION_PAYMENTSTATUS'
| 'StatusBoolean'
| 'STATUS_USE'
| 'PurchaseStatus'
| 'TRANG_THAI_NHAN_HANG'
| 'Type_create_edit_request'
| 'Product_Type'
| 'LOAI_SUA_HUY'
| 'Cach_tinh_han_no'
| 'MethodEvaluete'
| 'StatusSupplierEvaluate'
| 'evaluationsType'
| 'optionDistribution'
| 'optionStatusDetail_YCBG'
| 'optionTypeQuote'
| 'optionIndustryGroup'
| 'PO_Classify'
| 'LOAI_PHIEU_DE_NGHI_XUAT_KHO'
| 'TRANG_THAI_DE_NGHI_XUAT_KHO'
| ''
interface IGetOption {
  resourceCode?: string,
  name: nameOption
}
interface ISelect extends ISelectDefault {
  status?: number
}
export const getOption = ({resourceCode, name}:IGetOption): ISelect[] => {
  const system_option:any[] = useConfig().configOption  
  return system_option?.find((item:any) => (item.resourceCode === resourceCode || isStringNullOrEmpty(resourceCode)) && item.name.toLowerCase() === name.toLowerCase())?.option ?? []
}