import { getDataTypeColumnsPrint, getFormatColumnsPrint } from "@src/utility/Utils"
import { columnAdvanceRequest } from "./columns"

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
          width: 12,
          align: 'center',
          children: [
            [
              {
                headerText: "ĐỀ NGHỊ TẠM ỨNG",
                headerDisplay: "ĐỀ NGHỊ TẠM ỨNG",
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
          children: [
            [
              {
                headerText: "Tên tôi là",
                headerDisplay: "Tên tôi là",
                field: "employeeName",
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
                field: "departmentName",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Đề nghị cho tạm ứng số tiền",
                headerDisplay: "Đề nghị cho tạm ứng số tiền",
                field: "totalAmountRequestQd",
                dataType: 'number',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Viết bằng chữ",
                headerDisplay: "Viết bằng chữ",
                field: "totalAmountRequestQdText",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Lý do tạm ứng",
                headerDisplay: "Lý do tạm ứng",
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
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Hình thức tạm ứng",
                headerDisplay: "Hình thức tạm ứng",
                field: "paymentMethodName",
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
      field: "requestEmployee",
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
      field: 'advanceRequestDetails',
      headerText: 'Chi tiết đề nghị tạm ứng',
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