import { getDataTypeColumnsPrint, getFormatColumnsPrint, typeDecimal } from "@src/utility/Utils"
import { columnPurchaseOrder } from "./columns"
import { IFPrintDocument } from "es-print-template"
import { organizationFields, qrCodeFields, vendorFields } from "../shared-modal/function/FieldPrint"

export const defaultPrintSetting: IFPrintDocument = {
  name: 'Purchase order',
  isDefault: true,
  type: 'PurchaseOrder',
  resourceCode: 'PurchaseOrder',
  setting: {
    style: {},
    pageSetting: {
      marginTop: 0.5,
      marginBottom: 0.5,
      marginLeft: 1,
      marginRight: 1,
      opacity: 1,
      spaceLayout: 10,
      background: ''
    },
    layout: [
      [
        {
          width: 12,
          children: [
            [
              {
                headerText: "Số PO",
                headerDisplay: "Số PO",
                field: "code",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Ngày",
                headerDisplay: "Ngày",
                field: "purchaseDate",
                dataType: 'date',
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Nhà cung cấp",
                headerDisplay: "Nhà cung cấp",
                field: "vendorName",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Địa chỉ",
                headerDisplay: "Địa chỉ",
                field: "vendorAddress",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Người mua",
                headerDisplay: "Người mua",
                field: "purchaseEmployeeName",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Điện thoại",
                headerDisplay: "Điện thoại",
                field: "purchaseEmployeePhone",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          children: [
            [
              {
                headerText: "Căn cứ báo giá Quý Công ty đã gửi cho chúng tôi. Nay Công ty chúng tôi đồng ý đặt mua lô hàng theo chi tiết như sau:",
                headerDisplay: "Căn cứ báo giá Quý Công ty đã gửi cho chúng tôi. Nay Công ty chúng tôi đồng ý đặt mua lô hàng theo chi tiết như sau:",
                type: 'text',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 6,
          children: [
            [
              {
                headerText: "Số lượng giá trị đặt hàng:",
                headerDisplay: "Số lượng giá trị đặt hàng:",
                type: 'text',
                width: 12,
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ]
          ]
        },
        {
          width: 6,
          align: 'right',
          children: [
            [
              {
                headerText: "Tiền tệ",
                headerDisplay: "Tiền tệ",
                field: 'currencyCode',
                width: 12,
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          type: 'table',
          table: {
            columns: [
              {
                headerText: "STT",
                headerDisplay: "STT",
                field: 'stt',
                width: 40
              },
              {
                headerText: "Tên sản phẩm",
                headerDisplay: "Tên sản phẩm",
                field: 'productName',
                width: 250
              },
              {
                headerText: "Đơn vị tính",
                headerDisplay: "Đơn vị tính",
                field: 'unitName',
                width: 80
              },
              {
                headerText: "Số lượng",
                headerDisplay: "Số lượng",
                field: 'quantity',
                width: 120,
                dataType: 'number',
                fraction: typeDecimal('quantity')
              },
              {
                headerText: "Đơn giá",
                headerDisplay: "Đơn giá",
                field: 'unitPrice',
                dataType: 'number',
                width: 120,
                fraction: typeDecimal('unitPriceOversea')
              },
              {
                headerText: "Thành tiền",
                headerDisplay: "Thành tiền",
                field: 'totalAmount',
                dataType: 'number',
                width: 120,
                fraction: typeDecimal('overseaMoney')
              }
            ],
            header: {
              fontFamily: "Times New Roman",
              color: "000000",
              fontSize: 12,
              bold: true
            },
            content: {
              fontFamily: "Times New Roman",
              color: "000000",
              fontSize: 11
            },
            summary: {
              fontFamily: "Times New Roman",
              color: "000000",
              fontSize: 11,
              bold: true
            },
            isTotalTable: false,
            fieldTotalTable: [],
            fieldSums: ['quantity', 'unitPrice', 'totalAmount'],
            field: 'details'
          }
        }
      ],
      [
        {
          width: 12,
          children: [
            [
              {
                headerText: "(Bằng chữ)",
                headerDisplay: "(Bằng chữ)",
                width: 12,
                field: 'totalAmountText',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          children: [
            [
              {
                headerText: "Nội dung điều khoản",
                headerDisplay: "Nội dung điều khoản",
                field: 'purchaseTermsContent',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          align: 'right',
          children: [
            [
              {
                headerText: "Ngày .. tháng .. năm ....",
                headerDisplay: "Ngày .. tháng .. năm ....",
                dataType: 'date',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          type: 'signature',
          signature: {
            setting: {
              title: "Thông tin chữ ký",
              reportSigning: 1,
              loginSigning: 1,
              detail: [
                {
                  code: "Seller",
                  position: "Xác nhận của bên bán",
                  name: "",
                  title: "Xác nhận của bên bán"
                },
                {
                  code: "Buyer",
                  position: "Đại diện bên mua",
                  name: "",
                  title: "Đại diện bên mua"
                }
              ]
            },
            style: {
              fontFamily: "Times New Roman",
              color: "000000",
              fontSize: 12,
              bold: true
            }
          }
        }
      ]
    ]
  },
  dataFields: [
    ...organizationFields,
    ...vendorFields,
    ...qrCodeFields,
    {
      headerText: "Số đơn hàng",
      headerDisplay: "Số đơn hàng",
      field: "code",
      width: 5
    },
    {
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    },
    {
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendorName",
      width: 12
    },
    {
      headerText: "Mã nhà cung cấp",
      headerDisplay: "Mã nhà cung cấp",
      field: "vendorCode",
      width: 5
    },
    {
      headerText: "Địa chỉ nhà cung cấp",
      headerDisplay: "Địa chỉ nhà cung cấp",
      field: "vendorAddress",
      width: 12
    },
    {
      headerText: "Loại đơn mua",
      headerDisplay: "Loại đơn mua",
      field: "purchaseType",
      width: 5
    },
    {
      headerText: "Nội dung mua",
      headerDisplay: "Nội dung mua",
      field: "purchaseContent",
      width: 5
    },
    {
      headerText: "Hợp đồng mua hàng",
      headerDisplay: "Hợp đồng mua hàng",
      field: "contractCode",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyCode",
      width: 5
    },
    {
      headerText: "NV mua hàng",
      headerDisplay: "NV mua hàng",
      field: "purchaseEmployeeName",
      width: 5
    },
    {
      headerText: "Mã NV mua hàng",
      headerDisplay: "Mã NV mua hàng",
      field: "purchaseEmployeeCode",
      width: 5
    },
    {
      headerText: "Ghi chú",
      headerDisplay: "Ghi chú",
      field: "note",
      width: 12
    },
    {
      headerText: "Ngày đặt hàng",
      headerDisplay: "Ngày đặt hàng",
      field: "purchaseDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Hình thức mua",
      headerDisplay: "Hình thức mua",
      field: "purchaseFormName",
      width: 5
    },
    {
      headerText: "Điều kiện giao hàng",
      headerDisplay: "Điều kiện giao hàng",
      field: "deliveryCondition",
      width: 5
    },
    {
      headerText: "Đối tượng kê khai thuế",
      headerDisplay: "Đối tượng kê khai thuế",
      field: "objectDeclareTaxName",
      width: 5
    },
    {
      headerText: "Thời gian giao hàng",
      headerDisplay: "Thời gian giao hàng",
      field: "deliveryDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Địa chỉ giao hàng",
      headerDisplay: "Địa chỉ giao hàng",
      field: "addressShipping",
      width: 12
    },
    {
      headerText: "Người liên hệ",
      headerDisplay: "Người liên hệ",
      field: "employeeContactName",
      width: 5
    },
    {
      headerText: "Điều khoản thanh toán",
      headerDisplay: "Điều khoản thanh toán",
      field: "paymentTermName",
      width: 5
    },
    {
      headerText: "Số ngày được nợ",
      headerDisplay: "Số ngày được nợ",
      field: "debtDay",
      width: 5
    },
    {
      headerText: "Hình thức nhập kho",
      headerDisplay: "Hình thức nhập kho",
      field: "importWarehouseForm",
      width: 5
    },
    {
      headerText: "Số hóa đơn",
      headerDisplay: "Số hóa đơn",
      field: "invoiceNumber",
      width: 5
    },
    {
      headerText: "Đề nghị mua",
      headerDisplay: "Đề nghị mua",
      field: "purchaseRequestCode",
      width: 5
    },
    {
      headerText: "Tổng số lượng",
      headerDisplay: "Tổng số lượng",
      field: "totalQuantity",
      dataType: 'number',
      fraction: typeDecimal('quantity'),
      width: 5
    },
    {
      headerText: "Tổng (VND)",
      headerDisplay: "Tổng (VND)",
      field: "amountString",
      width: 5
    },
    {
      headerText: "Thành tiền Thuế GTGT",
      headerDisplay: "Thành tiền Thuế GTGT",
      field: "amountTaxString",
      width: 5
    },
    {
      headerText: "Bằng chữ (VND)",
      headerDisplay: "Bằng chữ (VND)",
      field: "totalAmountText",
      width: 5
    },
    {
      headerText: "Tổng tiền thanh toán bao gồm thuế",
      headerDisplay: "Tổng tiền thanh toán bao gồm thuế",
      field: "totalAmountString",
      width: 5
    },
    {
      headerText: "Ngày hóa đơn",
      headerDisplay: "Ngày hóa đơn",
      field: "invoiceDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Điều khoản MH",
      headerDisplay: "Điều khoản MH",
      field: "purchaseTermsName",
      width: 5
    },
    {
      headerText: "Nội dung điều khoản MH",
      headerDisplay: "Nội dung điều khoản MH",
      field: "purchaseTermsContent",
      width: 12
    },
    {
      headerText: "Người duyệt",
      headerDisplay: "Người duyệt",
      field: "approveByName",
      width: 5
    },
    {
      headerText: "Tệp đính kèm",
      headerDisplay: "Tệp đính kèm",
      field: "file",
      width: 5
    },
    {
      headerText: "Ngày tạo",
      headerDisplay: "Ngày tạo",
      field: "createdDate",
      dataType: "date",
      format: "dd/MM/yyyy HH:mm",
      width: 5
    },
    {
      headerText: "Tên người tạo",
      headerDisplay: "Tên người tạo",
      field: "createdName",
      width: 5
    },
    {
      headerText: "Ngày cập nhật",
      headerDisplay: "Ngày cập nhật",
      field: "updatedDate",
      dataType: "date",
      format: "dd/MM/yyyy HH:mm",
      width: 5
    },
    {
      headerText: "Tên người cập nhật",
      headerDisplay: "Tên người cập nhật",
      field: "updatedName",
      width: 5
    }
  ],
  tableFields: [
    {
      field: 'details',
      headerText: 'Chi tiết đơn mua hàng',
      columns: columnPurchaseOrder().map((item: any) => ({
        headerText: item.headerText ?? "",
        headerDisplay: item.headerText ?? "",
        field: item.field === '#' ? 'stt' : item.field,
        width: item.width ? Number(item.width) : 0,
        dataType: getDataTypeColumnsPrint(item.editType),
        format: getFormatColumnsPrint(item.editType)
      }))
    }
  ]
}