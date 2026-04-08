import { getDataTypeColumnsPrint, getFormatColumnsPrint } from "@src/utility/Utils"
import { columnReturnOrder } from "./columns"

export const defaultPrintSetting: any = {
  name: 'Return Order',
  isDefault: true,
  type: 'VendorReturn',
  resourceCode: 'VendorReturn',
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
          width: 10,
          align: 'left',
          children: [
            [
              {
                headerText: "CÔNG TY CỔ PHẦN EASTERN SUN VIỆT NAM",
                headerDisplay: "CÔNG TY CỔ PHẦN EASTERN SUN VIỆT NAM",
                type: 'text',
                style: {
                  fontSize: 13,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "TÒA NHÀ INTRACOM, 82 DỊCH VỌNG HẬU, CẦU GIẤY, HÀ NỘI",
                headerDisplay: "TÒA NHÀ INTRACOM, 82 DỊCH VỌNG HẬU, CẦU GIẤY, HÀ NỘI",
                type: 'text',
                style: {
                  fontSize: 13
                }
              }
            ],
            [
              {
                headerText: "0966086532abc@gmail.com",
                headerDisplay: "0966086532abc@gmail.com",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ]
          ]
        },
        {
          width: 2,
          align: 'center',
          children: [
            [
              {
                headerText: 'Ảnh',
                headerDisplay: 'Ảnh',
                type: 'image',
                height: 3,
                imageSetting: {
                  height: 75,
                  url: "https://cdn.becoxy.com/file/becoxy/2504/Logo_1.png",
                  width: 75
                },
                style: {
                  fontSize: 16,
                  bold: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 12,
          align: 'center',
          children: [
            [
              {
                headerText: "ĐƠN TRẢ HÀNG",
                headerDisplay: "ĐƠN TRẢ HÀNG",
                type: 'text',
                style: {
                  fontSize: 18,
                  bold: true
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
                headerText: "Số",
                headerDisplay: "Số",
                field: "code",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Ngày",
                headerDisplay: "Ngày",
                field: "returnDate",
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
                headerText: "Số đơn hàng",
                headerDisplay: "Số đơn hàng",
                field: "orderCode",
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
                headerText: "NV trả hàng",
                headerDisplay: "NV trả hàng",
                field: "employeeName",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Điện thoại",
                headerDisplay: "Điện thoại",
                field: "employeePhone",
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
          align: 'right',
          children: [
            [
              {
                headerText: "Tiền tệ",
                headerDisplay: "Tiền tệ",
                field: 'currencyCode',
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
                fraction: 2
              },
              {
                headerText: "Đơn giá",
                headerDisplay: "Đơn giá",
                field: 'unitPrice',
                width: 120,
                fraction: 2
              },
              {
                headerText: "Thành tiền",
                headerDisplay: "Thành tiền",
                field: 'totalAmount',
                width: 120,
                fraction: 2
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
            fieldSums: ['totalAmount'],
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
                headerText: "Bằng chữ",
                headerDisplay: "Bằng chữ",
                field: 'totalAmountText',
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
          align: 'right',
          children: [
            [
              {
                headerText: "Ngày .. tháng .. năm ....",
                headerDisplay: "Ngày .. tháng .. năm ....",
                type: 'currentDate',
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
    {
      headerText: "Số phiếu trả hàng",
      headerDisplay: "Số phiếu trả hàng",
      field: "code",
      width: 5
    },
    {
      headerText: "Đơn mua hàng",
      headerDisplay: "Đơn mua hàng",
      field: "orderCode",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyCode",
      width: 5
    },
    {
      headerText: "Ngày trả lại",
      headerDisplay: "Ngày trả lại",
      field: "returnDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendorName",
      width: 5
    },
    {
      headerText: "Địa chỉ",
      headerDisplay: "Địa chỉ",
      field: "vendorAddress",
      width: 12
    },
    {
      headerText: "Kho",
      headerDisplay: "Kho",
      field: "warehouseName",
      width: 5
    },
    {
      headerText: "NV trả hàng",
      headerDisplay: "NV trả hàng",
      field: "employeeName",
      width: 5
    },
    {
      headerText: "Thành tiền chưa thuế",
      headerDisplay: "Thành tiền chưa thuế",
      field: "amountNoTax",
      width: 5
    },
    {
      headerText: "Tiền thuế",
      headerDisplay: "Tiền thuế",
      field: "amountTax",
      width: 5
    },
    {
      headerText: "Thành tiền gồm thuế",
      headerDisplay: "Thành tiền gồm thuế",
      field: "totalAmount",
      width: 5
    },
    {
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    },
    {
      headerText: "Ghi chú",
      headerDisplay: "Ghi chú",
      field: "note",
      width: 5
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
      headerText: 'Chi tiết trả lại hàng mua',
      columns: columnReturnOrder().map((item: any) => ({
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