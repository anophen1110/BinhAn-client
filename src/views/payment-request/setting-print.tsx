import { getDataTypeColumnsPrint, getFormatColumnsPrint, typeDecimal } from "@src/utility/Utils"
import { columnPaymentRequest } from "./columns"

const date = new Date()
const day = String(date.getDate()).padStart(2, '0')
const month = String(date.getMonth() + 1).padStart(2, '0') 
const year = date.getFullYear()
export const defaultPrintSetting: any = {
  name: 'AdvanceRequest',
  isDefault: true,
  type: 'AdvanceRequest',
  resourceCode: 'AdvanceRequest',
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
          align: 'center',
          children: [
            [
              {
                headerText: "Số",
                headerDisplay: "Số",
                field: "code",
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
                dataType: 'requestDate',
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
                headerText: "Họ và tên người đề nghị",
                headerDisplay: "Họ và tên người đề nghị",
                field: "employeeName",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Bộ phận",
                headerDisplay: "Bộ phận",
                field: "departmentName",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Nội dung thanh toán",
                headerDisplay: "Nội dung thanh toán",
                field: "reason",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],          
            [
              {
                headerText: "Thời hạn thanh toán",
                headerDisplay: "Thời hạn thanh toán",
                field: "advanceDate",
                dataType:"date",
                width: 12,
                style: {
                  fontSize: 12
                }
              }
            ],
            [
              {
                headerText: "Chứng từ kèm theo",
                headerDisplay: "Chứng từ kèm theo",
                field: "",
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
                headerText: "Loại chứng từ",
                headerDisplay: "Loại chứng từ",
                field: 'voucherTypeName',
                width: 250
              },
              {
                headerText: "Ngày chứng từ",
                headerDisplay: "Ngày chứng từ",
                field: 'invoiceDate',
                dataType: 'date',
                format: 'dd/MM/yyyy',
                width: 120
              },
              {
                headerText: "Số chứng từ",
                headerDisplay: "Số chứng từ",
                field: 'invoiceCode',
                width: 120
              },
              {
                headerText: "Số tiền (VNĐ)",
                headerDisplay: "Số tiền (VNĐ)",
                field: 'requestAmountExchange',
                dataType: 'number',
                width: 120,
                fraction: typeDecimal('exchangeMoney')
              },
              {
                headerText: "Ghi chú",
                headerDisplay: "Ghi chú",
                field: 'note',
                width: 250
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
            fieldSums: ['requestAmountExchange'],
            field: 'details'
          }
        }
      ],
      [
        {
          width: 12,
          align: 'left',
          children: [
            [
              {
                headerText: "Bằng chữ",
                headerDisplay: "Bằng chữ",
                field: "totalAmountRequestQdText",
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
          align: 'left',
          children: [
            [
              {
                headerText: "Hình thức thanh toán",
                headerDisplay: "Hình thức thanh toán",
                field: "paymentMethodName",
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
          type: 'table',
          table: {
            columns: [
              {
                headerText: "Tên thụ hưởng",
                headerDisplay: "Tên thụ hưởng",
                field: 'vendorBankOwner',
                width: 250
              },
              {
                headerText: "Số tài khoản",
                headerDisplay: "Số tài khoản",
                field: 'vendorBankNumber',
                width: 120
              },
              {
                headerText: "Ngân hàng thụ hưởng",
                headerDisplay: "Ngân hàng thụ hưởng",
                field: 'bankNumber',
                width: 120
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
            fieldSums: [],
            field: 'listbank'
          }
        }
      ],
      [
        {
          width: 12,
          align: 'left',
          children: [
            [
              {
                headerText: `Ngày đề nghị: ${day.toString()}/${month.toString()}/${year.toString()}`,
                headerDisplay: `Ngày đề nghị: ${day.toString()}/${month.toString()}/${year.toString()}`,
                type: 'text',
                dataType: 'date',
                style: {
                  fontSize: 12,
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
                  code: "Proponent",
                  position: "Người lập",
                  name: "",
                  title: "Người lập"
                },
                {
                  code: "Department",
                  position: "Trưởng bộ phận",
                  name: "",
                  title: "Trưởng bộ phận"
                },
                {
                  code: "Payment",
                  position: "KT thanh toán",
                  name: "",
                  title: "KT thanh toán"
                },
                {
                  code: "Accountant",
                  position: "Kế toán trưởng",
                  name: "",
                  title: "Kế toán trưởng"
                },
                {
                  code: "Manager",
                  position: "Giám đốc",
                  name: "",
                  title: "Giám đốc"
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
      headerText: "Số đề nghị",
      headerDisplay: "Số đề nghị",
      field: "code",
      width: 5
    },
    {
      headerText: "Ngày đề nghị",
      headerDisplay: "Ngày đề nghị",
      field: "requestDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Người đề nghị",
      headerDisplay: "Người đề nghị",
      field: "employeeName",
      width: 5
    },
    {
      headerText: "Bộ phận",
      headerDisplay: "Bộ phận",
      field: "departmentName",
      width: 5
    },
    {
      headerText: "Tiền bằng chữ",
      headerDisplay: "Tiền bằng chữ",
      field: "requestAmountString",
      width: 5
    },
    {
      headerText: "Note",
      headerDisplay: "Note",
      field: "note",
      width: 5
    },
    {
      headerText: "advanceDateRead",
      headerDisplay: "advanceDateRead",
      field: "advanceDateRead",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyCode",
      width: 5
    },
    {
      headerText: "Tổng tiền đề nghị",
      headerDisplay: "Tổng tiền đề nghị",
      field: "totalAmountRequest",
      width: 5
    },
    {
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    },
    {
      headerText: "Trạng thái thanh toán",
      headerDisplay: "Trạng thái thanh toán",
      field: "paymentStatus",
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
      headerText: 'Chi tiết đề nghị tạm ứng',
      columns: columnPaymentRequest().map((item: any) => ({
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