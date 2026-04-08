import { getDataTypeColumnsPrint, getFormatColumnsPrint } from "@src/utility/Utils"
import { columnAdvanceReimbursement } from "./columns"
const date = new Date()
const day = String(date.getDate()).padStart(2, '0')
const month = String(date.getMonth() + 1).padStart(2, '0') 
const year = date.getFullYear()
export const defaultPrintSetting: any = {
  name: 'AdvanceReimbursement',
  isDefault: true,
  type: 'AdvanceReimbursement',
  resourceCode: 'AdvanceReimbursement',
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
          width: 2,
          align: 'center',
          children: [
            [
              {
                headerText: 'Ảnh',
                headerDisplay: 'Ảnh',
                type: 'image',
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
        },
        {
          width: 10,
          align: 'center',
          children: [
            [
              {
                headerText: "CÔNG TY TNHH DỤNG CỤ AN MI",
                headerDisplay: "CÔNG TY TNHH DỤNG CỤ AN MI",
                type: 'text',
                style: {
                  fontSize: 14,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "Số nhà 27/1 ngõ 105, tập thể Tổng cục 2, P. Xuân Tảo, Q. Bắc Từ Liêm, Tp. Hà Nội",
                headerDisplay: "Số nhà 27/1 ngõ 105, tập thể Tổng cục 2, P. Xuân Tảo, Q. Bắc Từ Liêm, Tp. Hà Nội",
                type: 'text',
                style: {
                  fontSize: 10
                }
              }
            ],
            [
              {
                headerText: "Điện thoại: 024 3556 2635",
                headerDisplay: "Điện thoại: 024 3556 2635",
                type: 'text',
                style: {
                  fontSize: 10
                }
              }
            ],
            [
              {
                headerText: "Website: www.anmitools.com",
                headerDisplay: "Website: www.anmitools.com",
                field: "",
                width: 6,
                style: {
                  fontSize: 10
                }
              },
              {
                headerText: "E-mail: info@anmitools.com",
                headerDisplay: "E-mail: info@anmitools.com",
                field: "",
                width: 6,
                style: {
                  fontSize: 10
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 6,
          align: 'left',
          children: [
            [
              {
                headerText: "Biểu mẫu: FKT-04-TT",
                headerDisplay: "Biểu mẫu: FKT-04-TT",
                style: {
                  fontSize: 10,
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
                headerText: "Mẫu số: 04-TT",
                headerDisplay: "Mẫu số: 04-TT",
                style: {
                  fontSize: 10,
                  bold: true
                }
              }
            ]
          ]
        }
      ],
      [
        {
          width: 2,
          align: 'left',
          children: [
            [
              {
                headerText: "",
                headerDisplay: "",
                type: 'text',
                style: {
                  fontSize: 10
                }
              }
            ]
          ]
        },
        {
          width: 5,
          align: 'left',
          children: [
            [
              {
                headerText: "",
                headerDisplay: "",
                type: 'text',
                style: {
                  fontSize: 10
                }
              }
            ]
          ]
        },
        {
          width: 5,
          align: 'right',
          children: [
            [
              {
                headerText: "(Ban hành theo Thông tư số 200/2014/TT-BTCNgày 22/12/2014 của Bộ Tài chính)",
                headerDisplay: "(Ban hành theo Thông tư số 200/2014/TT-BTCNgày 22/12/2014 của Bộ Tài chính)",
                type: 'text',
                style: {
                  fontSize: 10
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
                headerText: "GIẤY THANH TOÁN TIỀN TẠM ỨNG",
                headerDisplay: "GIẤY THANH TOÁN TIỀN TẠM ỨNG",
                type: 'text',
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
          children: [
            [
              
              {
                headerText: "",
                headerDisplay: "",
                width: 6,
                style: {
                  fontSize: 12
                }
              },
              {
                headerText: "Số",
                headerDisplay: "Số",
                field: "code",
                width: 6,
                style: {
                  fontSize: 12
                }
              }
            ],
            [
              {
                headerText: "Họ và tên người thanh toán",
                headerDisplay: "Họ và tên người thanh toán",
                field: "employeeName",
                width: 12,
                style: {
                  fontSize: 12
                }
              }
            ],
            [
              {
                headerText: "Bộ phận (hoặc địa chỉ)",
                headerDisplay: "Bộ phận (hoặc địa chỉ)",
                field: "departmentName",
                width: 12,
                style: {
                  fontSize: 12
                }
              }
            ],
            [
              {
                headerText: "Đề nghị được thanh toán số tiền",
                headerDisplay: "Đề nghị được thanh toán số tiền",
                field: "amount",
                dataType: 'number',
                width: 12,
                style: {
                  fontSize: 12
                }
              }
            ],
            [
              {
                headerText: "Thời hạn thanh toán",
                headerDisplay: "Thời hạn thanh toán",
                field: "date",
                dataType:"date",
                width: 12,
                style: {
                  fontSize: 12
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
                headerText: "Diễn giải",
                headerDisplay: "Diễn giải",
                field: 'description',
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
                headerText: "Số tiền",
                headerDisplay: "Số tiền",
                field: 'amount',
                dataType: 'number',
                width: 120,
                fraction: 2
              },
              {
                headerText: "Ghi chú",
                headerDisplay: "Ghi chú",
                field: 'description',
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
            fieldSums: ['amount'],
            field: 'detail'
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
                headerText: `Ngày đề nghị: ${day.toString()} tháng ${month.toString()} năm ${year.toString()}`,
                headerDisplay: `Ngày đề nghị: ${day.toString()} tháng ${month.toString()} năm ${year.toString()}`,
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
      headerText: "Số",
      headerDisplay: "Số",
      field: "code",
      width: 5
    },
    {
      headerText: "Họ và tên người thanh toán",
      headerDisplay: "Họ và tên người thanh toán",
      field: "employeeName",
      width: 5
    },
    {
      headerText: "Bộ phận (hoặc địa chỉ)",
      headerDisplay: "Bộ phận (hoặc địa chỉ)",
      field: "departmentName",
      width: 5
    },
    {
      headerText: "Đề nghị được thanh toán số tiền",
      headerDisplay: "Đề nghị được thanh toán số tiền",
      field: "amount",
      width: 5
    },
    {
      headerText: "Thời hạn thanh toán",
      headerDisplay: "Thời hạn thanh toán",
      field: "date",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    }
  ],
  tableFields: [
    {
      field: 'detail',
      headerText: 'Chi tiết hoàn ứng',
      columns: columnAdvanceReimbursement().map((item: any) => ({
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