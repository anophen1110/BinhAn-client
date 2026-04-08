export const defaultPrintSetting: any = {
  name: 'CheckProgress',
  isDefault: true,
  type: 'CheckProgress',
  resourceCode: 'CheckProgress',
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
                headerText: "KIỂM SOÁT TIẾN ĐỘ",
                headerDisplay: "KIỂM SOÁT TIẾN ĐỘ",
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
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Số đề nghị",
                headerDisplay: "Số đề nghị",
                field: "prCode",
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
                headerText: "Người đặt hàng",
                headerDisplay: "Người đặt hàng",
                field: "employeeName",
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
                headerText: "Ngày đặt hàng",
                headerDisplay: "Ngày đặt hàng",
                field: "orderDate",
                dataType: 'date',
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
      headerText: "Mã sản phẩm NCC",
      headerDisplay: "Mã sản phẩm NCC",
      field: "productCodeNcc",
      width: 5
    },
    {
      headerText: "Tên sản phẩm NCC",
      headerDisplay: "Tên sản phẩm NCC",
      field: "productNameNcc",
      width: 5
    },
    {
      headerText: "Mã sản phẩm NB",
      headerDisplay: "Mã sản phẩm NB",
      field: "productCode",
      width: 5
    },
    {
      headerText: "Mã sản phẩm NCC đề nghị mua",
      headerDisplay: "Mã sản phẩm NCC đề nghị mua",
      field: "prProductCodeNcc",
      width: 5
    },
    {
      headerText: "Số đơn mua hàng",
      headerDisplay: "Số đơn mua hàng",
      field: "poCode",
      width: 5
    },
    {
      headerText: "Số đề nghị",
      headerDisplay: "Số đề nghị",
      field: "prCode",
      width: 5
    },
    {
      headerText: "Số đơn hàng bán",
      headerDisplay: "Số đơn hàng bán",
      field: "soCode",
      width: 5
    },
    {
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendorName",
      width: 12
    },
    {
      headerText: "SL đề nghị",
      headerDisplay: "SL đề nghị",
      field: "quantityRequest",
      width: 5
    },
    {
      headerText: "SL đơn hàng",
      headerDisplay: "SL đơn hàng",
      field: "quantity",
      width: 5
    },
    {
      headerText: "ĐVT",
      headerDisplay: "ĐVT",
      field: "unitName",
      width: 5
    },
    {
      headerText: "Ngày đặt hàng",
      headerDisplay: "Ngày đặt hàng",
      field: "orderDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày cần",
      headerDisplay: "Ngày cần",
      field: "needDate",
      dataType: "date",
      format: "dd/MM/yyyy",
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
      headerText: "Ngày kiểm tra",
      headerDisplay: "Ngày kiểm tra",
      field: "checkDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày nhập kho",
      headerDisplay: "Ngày nhập kho",
      field: "checkDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Người đặt hàng",
      headerDisplay: "Người đặt hàng",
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
      headerText: "Người xử lý",
      headerDisplay: "Người xử lý",
      field: "purchaseEmployeeName",
      width: 5
    },
    {
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    }
  ]
}