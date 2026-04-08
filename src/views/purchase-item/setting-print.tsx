export const defaultPrintSetting: any = {
  name: 'purchaseItem',
  isDefault: true,
  type: 'PurchaseItem',
  resourceCode: 'PurchaseItem',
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
                headerText: "Văn bản",
                headerDisplay: "",
                type: 'text'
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
                headerText: "SẢN PHẨM CHỜ MUA",
                headerDisplay: "SẢN PHẨM CHỜ MUA",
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
                headerText: "Số đề nghị",
                headerDisplay: "Số đề nghị",
                field: "requestCode",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Số đơn hàng bán",
                headerDisplay: "Số đơn hàng bán",
                field: "soCode",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Người đề nghị",
                headerDisplay: "Người đề nghị",
                field: "requestByName",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Ngày đề nghị",
                headerDisplay: "Ngày đề nghị",
                field: "requestDate",
                dataType: 'date',
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Tiền tệ",
                headerDisplay: "Tiền tệ",
                field: "currencyCode",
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
                headerText: "Giấy tờ chứng minh đi kèm (nếu có)",
                headerDisplay: "Giấy tờ chứng minh đi kèm (nếu có)",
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
          children: [
            [
              {
                headerText: "Tôi xin chân thành cảm ơn!",
                headerDisplay: "Tôi xin chân thành cảm ơn!",
                width: 12,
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
                  code: "Director",
                  position: "Giám đốc",
                  name: "",
                  title: "Giám đốc"
                },
                {
                  code: "Treasurer",
                  position: "Phòng HC - NS",
                  name: "",
                  title: "Phòng HC - NS"
                },
                {
                  code: "Storekeeper",
                  position: "Quản lý bộ phận",
                  name: "",
                  title: "Quản lý bộ phận"
                },
                {
                  code: "Preparer",
                  position: "Người viết đơn",
                  name: "",
                  title: "Người viết đơn"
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
      field: "requestCode",
      width: 5
    },
    {
      headerText: "Mã sản phẩm NB",
      headerDisplay: "Mã sản phẩm NB",
      field: "productCode",
      width: 5
    },
    {
      headerText: "Tên sản phẩm NB",
      headerDisplay: "Tên sản phẩm NB",
      field: "productName",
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
      headerText: "Người đề nghị",
      headerDisplay: "Người đề nghị",
      field: "requestByName",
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
      headerText: "Ngày cần hàng",
      headerDisplay: "Ngày cần hàng",
      field: "deliveryDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyCode",
      width: 5
    },
    {
      headerText: "Số đơn hàng bán",
      headerDisplay: "Số đơn hàng bán",
      field: "socode",
      width: 5
    },
    {
      headerText: "Đơn vị tính",
      headerDisplay: "Đơn vị tính",
      field: "unitName",
      width: 5
    },
    {
      headerText: "Số lượng yêu cầu",
      headerDisplay: "Số lượng yêu cầu",
      field: "quantity",
      width: 5
    },
    {
      headerText: "Đơn giá dự kiến",
      headerDisplay: "Đơn giá dự kiến",
      field: "unitPrice",
      width: 5
    },
    {
      headerText: "Thành tiền dự kiến",
      headerDisplay: "Thành tiền dự kiến",
      field: "amount",
      width: 5
    },
    {
      headerText: "Người được giao",
      headerDisplay: "Người được giao",
      field: "employeeName",
      width: 5
    },
    {
      headerText: "Ghi chú",
      headerDisplay: "Ghi chú",
      field: "note",
      width: 12
    },
    {
      headerText: "Kho",
      headerDisplay: "Kho",
      field: "warehouseName",
      width: 5
    },
    {
      headerText: "Mức độ ưu tiên",
      headerDisplay: "Mức độ ưu tiền",
      field: "priorityLevelName",
      width: 5
    }
  ]
}