export const defaultPrintSetting: any = {
  name: 'PurchaseDetailProduction',
  isDefault: true,
  type: 'PurchaseDetailProduction',
  resourceCode: 'PurchaseDetailProduction',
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
                headerText: "CHI TIẾT MUA HÀNG SẢN XUẤT",
                headerDisplay: "CHI TIẾT MUA HÀNG SẢN XUẤT",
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
                headerText: "Số đơn mua hàng",
                headerDisplay: "Số đơn mua hàng",
                field: "poCode",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Số đơn hàng bán",
                headerDisplay: "Số đơn hàng bán",
                field: "poCode",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Khách hàng",
                headerDisplay: "Khách hàng",
                field: "customerName",
                width: 12,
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
                headerText: "Ngày giao yêu cầu",
                headerDisplay: "Ngày giao yêu cầu",
                field: "requestDate",
                dataType: "date",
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
      headerText: "Số đơn mua hàng",
      headerDisplay: "Số đơn mua hàng",
      field: "poCode",
      width: 5
    },
    {
      headerText: "Số đơn hàng bán",
      headerDisplay: "Số đơn hàng bán",
      field: "soCode",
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
      headerText: "Mã sản phẩm KH",
      headerDisplay: "Mã sản phẩm KH",
      field: "productCodeKh",
      width: 5
    },
    {
      headerText: "Tên sản phẩm KH",
      headerDisplay: "Tên sản phẩm KH",
      field: "productNameKh",
      width: 5
    },
    {
      headerText: "Khách hàng",
      headerDisplay: "Khách hàng",
      field: "customerName",
      width: 5
    },
    {
      headerText: "Tên viết tắt khách hàng",
      headerDisplay: "Tên viết tắt khách hàng",
      field: "shortName",
      width: 5
    },
    {
      headerText: "Mã khắc sản phẩm",
      headerDisplay: "Mã khắc sản phẩm",
      field: "productCodeRef",
      width: 5
    },
    {
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendorName",
      width: 5
    },
    {
      headerText: "Hình thức",
      headerDisplay: "Hình thức",
      field: "form",
      width: 5
    },
    {
      headerText: "Phân loại",
      headerDisplay: "Phân loại",
      field: "className",
      width: 5
    },
    {
      headerText: "Yêu cầu",
      headerDisplay: "Yêu cầu",
      field: "request",
      width: 5
    },
    {
      headerText: "Bộ phận thực hiện",
      headerDisplay: "Bộ phận thực hiện",
      field: "departmentName",
      width: 5
    },
    {
      headerText: "Số lượng YCSX",
      headerDisplay: "Số lượng YCSX",
      field: "quantityYcsx",
      width: 5
    },
    {
      headerText: "Số lượng nhập kho",
      headerDisplay: "Số lượng nhập kho",
      field: "quantityImport",
      width: 5
    },
    {
      headerText: "Số lượng chưa NK",
      headerDisplay: "Số lượng chưa NK",
      field: "quantityYetImport",
      width: 5
    },
    {
      headerText: "Ngày KH mong muốn",
      headerDisplay: "Ngày KH mong muốn",
      field: "khDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày giao yêu cầu",
      headerDisplay: "Ngày giao yêu cầu",
      field: "requestDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày SX xác nhận",
      headerDisplay: "Ngày SX xác nhận",
      field: "confirmDate",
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
      headerText: "Trạng thái YCSX",
      headerDisplay: "Trạng thái YCSX",
      field: "statusYcsxName",
      width: 5
    }
  ]
}