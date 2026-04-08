/* eslint-disable no-unused-vars */
import { Control, FieldErrors, UseFormGetValues, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { InputType } from "reactstrap/types/lib/Input"

export interface IFDataProps {
    open: boolean
    children: any
    toggleSidebar: any
    width?: string | number
    keyboard?: boolean
    hiddenBackground?: boolean
    hiddenFullScreenButton?: boolean
}

export interface IFDataProps {
    open: boolean
    children: any
    toggleSidebar: any
    width?: string | number
    keyboard?: boolean
    hiddenBackground?: boolean
    hiddenFullScreenButton?: boolean
}

//#region Using in select-table
export type IFColumnSelectTable = {
    field: string;
    headerText: string;
    visible?: boolean;
    textAlign?: 'left' | 'right' | 'center';
    type?: 'text' | 'numeric' | 'date' | 'datetime';
    template?: any;
    typeCondition?: any;
    fraction?: number;
    width?: number;
    maxWidth?: number;
    minWidth?: number;
};
export interface ISelectTableBox {
    id?: string,
    name: string,
    control: any,
    defaultValue?: any,
    isMulti?: boolean,
    isLabel?: boolean,
    inLine?: boolean,
    labelComponent?: any,
    options: any[],
    loadOptions?: any,
    placeholder?: string,
    disabled?: boolean,
    label?: any
    labelSize?: any
    required?: boolean
    errors?: any,
    cssClass?: string
    callback?: any
    confirmHandle?: any
    columns?: IFColumnSelectTable[]
    handleAddNew?: any
    fieldLabel?: string
    fieldValue?: string
    isClearable?: boolean
    noHeader?: boolean
    desciptionLabel?: string,
    classLabel?: string
}

export interface IPropLabel {
    id: string,
    required?: boolean,
    label: string,
    name: string,
    classLabel?: string
    isLabel?: boolean,
    desciptionLabel?: string
}
//#endregion Using in select-table
//#region Using in model-export-excel
export type IFDataProps_ExportExcel = {
    openModal: boolean,
    typeModal: string,
    handleModal: any,
    windowSize: any,
    dataItem: any,
    columns: any,
    setCheckDetailExport?: any,
    columnGroups?: any[],
    //Mã định danh chức năng
    stateid: string
    url?: string
    dataOption?: string
    t?: any
}
//#endregion Using in model-export-excel
//#region using for model-import-excel
export interface IFPropsDetail_TabSelect_ImportExcel {
    control?: Control<IFDataExcel>
    watch?: UseFormWatch<IFDataExcel>
    errors?: FieldErrors<IFDataExcel>
    setValue?: UseFormSetValue<IFDataExcel>
    getValues?: UseFormGetValues<IFDataExcel>
    optionField?: any[]
    windowSize?: any
    formatNumber?: IFNumberFormat,
    getExcelTemplate?: any
    stateId: string | undefined | ''
    nameExportTemplate: string | undefined | ''
}
export interface IFPropsDetail_TabMerge_ImportExcel {
    control?: Control<IFDataExcel>
    watch?: UseFormWatch<IFDataExcel>
    errors?: FieldErrors<IFDataExcel>
    setValue?: UseFormSetValue<IFDataExcel>
    getValues?: UseFormGetValues<IFDataExcel>
    optionField?: any[]
    windowSize?: any
    formatNumber?: IFNumberFormat,
    getExcelTemplate?: any
}
export interface IFPropsDetail_Lite {
    control?: Control<IFDataExcel>
    watch?: UseFormWatch<IFDataExcel>
    errors?: FieldErrors<IFDataExcel>
    setValue?: UseFormSetValue<IFDataExcel>
    getValues?: UseFormGetValues<IFDataExcel>
    windowSize?: any
    formatNumber?: IFNumberFormat,
    getExcelTemplate?: any
}
export interface IFPropsDetail extends IFPropsDetail_Lite {
    modelExcel: IFDataExcel,
    //Trạng thái hiển thị hoặc ẩn chức năng
    isOpen: boolean | false,
    //Cập nhật trạng thái hiển thị
    isOpenHandle: (isOpen: any) => void,
    //State accept break check valid data by api before send data to server import
    isBreakValidData?: boolean | false,
    //Bỏ qua một dòng lưu nếu lỗi dữ liệu
    isBreakSaveErrorRow?: boolean | false,
    //Dữ liệu được đưa lên kèm theo khi lưu
    dataPostServer?: string | "",
    //Hàm kiểm tra dữ liệu phía client trước khi đưa lên api server
    funcCheckValid?: ((value: any) => any) | undefined,
    pageOptions?: number[] | []
    pageSizeDefault?: number | 10
    headerHandleErrorExcelColumns?: any[],
    //Mã định danh chức năng
    stateid: string,
    //Biến cho phép tùy chỉnh dữ liệu và không tự động đẩy dữ liệu lên server theo đường dẫn mặc định
    isBreakAutoImport: boolean | false,
    //Hàm này chỉ được sử dụng khi isBreakAutoImport = true
    //Hàm trả về dữ liệu trong trường hợp cho phép tùy chỉnh dữ liệu và không tự động đẩy dữ liệu lên server theo đường dẫn mặc định { dataValid }
    breakAutoImportHandle: ((data: any) => any) | undefined,
    //Tên tải mẫu nếu có cấu hình
    nameExportTemplate: string | undefined | ''
    //Cho phép đọc dữ liệu dưới dạng log
    isDebug?: boolean | undefined | false
}
export interface IFPropsDetail_ImportInvalid extends IFPropsDetail_Lite {
    isOpen: boolean | false,
    pageOptions: number[]
    pageSizeDefault: number
    dataInvalid: any[]
    dataValid: any[]
    dataValidate: any[]
    dataError: any[]
    headerValidateExcelColumns?: any[]
    headerHandleErrorExcelColumns: any[],
    callback?: any
}
//#endregion using for model-import-excel

//#region using for common 
export interface IFDataExcel {
    step: number
    file?: any,
    sheetId?: string,
    headerRow?: number
    dataMap: IFDataMapExcel[]
}

export interface IFDataMapExcel {
    field: string
    headerDefault: string[]
    header: string
    dataType: 'numeric' | 'string' | 'date' | 'datetime' | 'boolean'
    column?: string
    disableEdit?: boolean
    isRequired?: boolean,
    width?: number
    minWidth?: number
    maxWidth?: number
    textAlign?: 'center' | 'left' | 'right'
}

export type IFNumberFormat = {
    dateFormat?: string
    decimalSeparator?: string
    thousandSeparator?: string
    colorNegative?: string //màu số âm
    prefixNegative?: string//tiền tố số âm
    suffixNegative?: string//hậu tố số âm
}
//#endregion using for common

//#region using for model header

export interface IFDataProps_ModelHeader {
    title: string
    handleModal?: any
    typeModal?: string
    component?: any
}

//#endregion using for model header

//#region using for model export excel 
export interface IFDataStyleSetting {
    color?: string
    backgroundColor?: string
    fontFamily?: string
    fontSize?: number
    row?: number
    bold?: boolean
    italic?: boolean
    underline?: boolean
}

export interface IFGetInfoSheetApiParams {
    file: any
}

export interface IFGetInfoColumnApiParams {
    file: any
    headerRow: number
    sheetId: string
}

export interface IFExportExcel {
    columns: any[]
    keyword?: string
    id?: string
    countRowHeader: number
    title: string
    subtitle: string
    organizationId: string
    filter: string
    order: string
}

export interface IFReportExportExcel extends IFExportExcel {
    fieldSums: string[],
    groupby: string[]
    style: IFDataExportExcelSetting
}

export interface IFLastTMSReportApi {
    resourceCode: string
    organizationId: string
}

export interface IFDataExportExcelSetting {
    title: IFDataStyleSetting
    subtitle: IFDataStyleSetting
    header: IFDataStyleSetting
    group1: IFDataStyleSetting
    group2: IFDataStyleSetting
    group3: IFDataStyleSetting
    content: IFDataStyleSetting
    summary: IFDataStyleSetting
    nameFile?: string
    textTitle?: string
    textSubtitle?: string
}
//#endregion using for model export excel

//#region using for input
export interface IPropLabel_input {
    required?: boolean,
    label: string,
    name: string,
    isLabel?: boolean,
}
//#endregion

//#region using for input checkbox
export interface IFormInput {
    control: any,
    name: string,
    label: string,
    labelSize?: string,
    disabled?: boolean,
    callback?: any,
    isLabel?: boolean,
    inLine?: boolean
    confirmHandle?: any
    reverse?: boolean
    desciptionLabel?: string
    text?: string

    checked?: boolean
}
//#endregion

//#region using for input date
export interface IFFormInput {
    id?: string
    onKeyDown: any
    dateFormat: string,
    onChange: any
    className?: string
    value: Date
}
//#endregion
//#region using for input number
export interface IFFormInput_InputNumber {
    control: any,
    name: string,
    id?: string,
    type?: InputType,
    label: string,
    labelSize?: string,
    required?: boolean,
    errors?: any,
    classes?: string,
    min?: number,
    max?: number,
    fractionCurrency?: number,
    disabled?: boolean,
    width?: number,
    isLabel?: boolean,
    inLine?: boolean,
    placeholder?: string,
    thousandSeparator?: string,
    decimalSeparator?: string
    callback?: any
    allowNegative?: boolean
    fixedDecimalScale?: boolean
}
//#endregion

//#region using for input style
export interface IFDataStyleSetting_Style {
    color: string
    backgroundColor: string
    fontFamily: string
    fontSize: number
    bold: boolean
    italic: boolean
    underline: boolean
}

export interface IFDataInputStyle {
    value: IFDataStyleSetting_Style,
    onChange: any,
    disabled?: boolean,
    disabledColor?: boolean
    disabledBackgroundColor?: boolean
    disabledFontFamily?: boolean
    disabledFontSize?: boolean
    disabledBold?: boolean
    disabledItalic?: boolean
    disabledUnderline?: boolean
}
export interface IFFormInput_Style {
    control: any,
    name: string,
    label: string,
    labelSize?: string,
    required?: boolean,
    errors?: any,
    classes?: string,
    height?: number | string,
    disabled?: boolean,
    isLabel?: boolean,
    inLine?: boolean,
    placeholder?: string,
    callback?: any
    tooltipText?: string;
    disabledBackgroundColor?: boolean;
    disabledFontFamily?: boolean;
    disabledFontSize?: boolean;
    disabledBold?: boolean;
    disabledItalic?: boolean;
    disabledUnderline?: boolean;
}
//#endregion

//#region using for input text
export interface IFFormInput_InputText {
    control: any,
    name: string,
    id?: string,
    type?: InputType,
    label: string,
    labelSize?: string,
    required?: boolean,
    errors?: any,
    classes?: string,
    height?: number | string,
    min?: number,
    max?: number,
    disabled?: boolean,
    row?: number,
    isLabel?: boolean,
    inLine?: boolean,
    autoFocus?: boolean,
    placeholder?: string,
    callback?: any
    readOnly?: boolean
}
//#endregion