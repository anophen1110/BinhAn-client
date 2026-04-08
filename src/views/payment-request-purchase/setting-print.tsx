import { getDataTypeColumnsPrint, getFormatColumnsPrint } from "@src/utility/Utils"
import { columnAdvanceRequest } from "../advance-request/columns"

export const defaultPrintSetting: any = {
  name: 'PaymentRequestPurchase',
  isDefault: true,
  type: 'PaymentRequestPurchase',
  resourceCode: 'PaymentRequestPurchase',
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
                height: 4,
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
                  fontSize: 13,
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
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Điện thoại: 024 3556 2635",
                headerDisplay: "Điện thoại: 024 3556 2635",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Website: www.anmitools.com",
                headerDisplay: "Website: www.anmitools.com",
                type: "text",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "E-mail: info@anmitools.com",
                headerDisplay: "E-mail: info@anmitools.com",
                type: "text",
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
          width: 6,
          align: 'left',
          children: [
            [
              {
                headerText: "Biểu mẫu: FKT-05-TT",
                headerDisplay: "Biểu mẫu: FKT-05-TT",
                type: 'text',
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
                headerText: "Mẫu số: 05-TT",
                headerDisplay: "Mẫu số: 05-TT",
                type: 'text',
                style: {
                  fontSize: 11,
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
          align: 'right',
          children: [
            [
              {
                headerText: "(Ban hành theo Thông tư số 200/2014/TT-BTC",
                headerDisplay: "(Ban hành theo Thông tư số 200/2014/TT-BTC",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Ngày 22/12/2014 của Bộ Tài chính)",
                headerDisplay: "Ngày 22/12/2014 của Bộ Tài chính)",
                type: 'text',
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
          align: 'center',
          children: [
            [
              {
                headerText: "GIẤY ĐỀ NGHỊ THANH TOÁN",
                headerDisplay: "GIẤY ĐỀ NGHỊ THANH TOÁN",
                type: 'text',
                style: {
                  fontSize: 18,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "Số",
                headerDisplay: "Số",
                field: 'code',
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
                headerText: "Người đề nghị",
                headerDisplay: "Người đề nghị",
                field: "employeeName",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Bộ phận",
                headerDisplay: "Bộ phận",
                field: "vendorName",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Nội dung thanh toán",
                headerDisplay: "Nội dung thanh toán",
                field: "note",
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
                dataType: 'date',
                width: 12,
                style: {
                  fontSize: 11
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
                field: 'voucherType',
                width: 120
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
            fieldSums: [],
            field: 'advanceRequestDetails'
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
                width: 12,
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ],
            [
              {
                headerText: "Hình thức thanh toán",
                headerDisplay: "Hình thức thanh toán",
                field: 'paymentMethodName',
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
                field: 'vendorBankName',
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
            fieldSums: [],
            field: 'advanceRequestDetails'
          }
        }
      ],
      [
        {
          width: 12,
          children: [
            [
              {
                headerText: "Ngày đề nghị",
                headerDisplay: "Ngày đề nghị",
                field: 'requestDate',
                dataType: 'date',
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
      headerText: "Số phiếu",
      headerDisplay: "Số phiếu",
      field: "code",
      width: 5
    },
    {
      headerText: "Đơn vị nhận",
      headerDisplay: "Đơn vị nhận",
      field: "unit",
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
      headerText: "Số tờ khai",
      headerDisplay: "Số tờ khai",
      field: "declarationNumber",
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
      field: "paymentStatusName",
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
      field: 'advanceRequestDetails',
      headerText: 'Chi tiết đề nghị thanh toán chi phí mua hàng',
      columns: columnAdvanceRequest().map((item: any) => ({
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