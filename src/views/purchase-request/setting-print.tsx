import { getDataTypeColumnsPrint, getFormatColumnsPrint, typeDecimal } from "@src/utility/Utils"
import { columnPurchaseRequest } from "./columns"
import { IFPrintDocument } from "es-print-template"

export const defaultPrintSetting: IFPrintDocument = {
  name: 'Purchase request',
  isDefault: true,
  type: 'PurchaseRequest',
  resourceCode: 'PurchaseRequest',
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
                headerText: "Ngày .. tháng .. năm ....",
                headerDisplay: "Ngày .. tháng .. năm ....",
                dataType: 'date',
                width: 12,
                style: {
                  fontSize: 13
                }
              }
            ],
            [
              {
                headerText: "Số phiếu",
                headerDisplay: "Số phiếu",
                field: 'code',
                width: 12,
                style: {
                  fontSize: 13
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
                field: "requestByName",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Ngày đề nghị",
                headerDisplay: "Ngày đề nghị",
                field: "requestDate",
                dataType: 'date',
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Mục đích đề nghị",
                headerDisplay: "Mục đích đề nghị",
                field: "proposal",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Loại đơn mua",
                headerDisplay: "Loại đơn mua",
                field: "purchaseType",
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
                headerText: "Vật tư",
                headerDisplay: "Vật tư",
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
                headerText: "Số lượng đề nghị",
                headerDisplay: "Số lượng đề nghị",
                field: 'quantity',
                dataType: 'number',
                width: 80,
                fraction: typeDecimal('quantity')
              },
              {
                headerText: "Ngày cần",
                headerDisplay: "Ngày cần",
                field: 'deliveryDate',
                dataType: 'date',
                format: 'dd/MM/yyyy',
                width: 80
              },
              {
                headerText: "Ghi chú",
                headerDisplay: "Ghi chú",
                field: 'note',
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
            fieldSums: ['quantityRequest', 'quantityApproved'],
            field: 'purchaseRequestDetail'
          }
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
                  code: "Creator",
                  position: "Người lập phiếu",
                  name: "",
                  title: "Người lập phiếu"
                },
                {
                  code: "Director",
                  position: "Giám đốc",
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
      headerText: "Mục đích đề nghị",
      headerDisplay: "Mục đích đề nghị",
      field: "proposal",
      width: 12
    },
    {
      headerText: "Người đề nghị",
      headerDisplay: "Người đề nghị",
      field: "requestByName",
      width: 5
    },
    {
      headerText: "Bộ phận mua",
      headerDisplay: "Bộ phận mua",
      field: "departmentName",
      width: 5
    },
    {
      headerText: "Loại đề nghị",
      headerDisplay: "Loại đề nghị",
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
      headerText: "Ghi chú",
      headerDisplay: "Ghi chú",
      field: "note",
      width: 12
    },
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
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    },
    {
      headerText: "Đối tượng kê khai thuế",
      headerDisplay: "Đối tượng kê khai thuế",
      field: "objectDeclareTax",
      width: 5
    },
    {
      headerText: "Bộ phận sử dụng",
      headerDisplay: "Bộ phận sử dụng",
      field: "departmentUseName",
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
      field: 'purchaseRequestDetail',
      headerText: 'Chi tiết đề nghị mua hàng',
      columns: columnPurchaseRequest().map((item: any) => ({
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