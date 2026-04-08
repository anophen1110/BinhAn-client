export const defaultPrintSetting: any = {
  name: 'Purchasedetailcommerce',
  isDefault: true,
  type: 'Purchasedetailcommerce',
  resourceCode: 'Purchasedetailcommerce',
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
                headerText: "CHI TIẾT MUA HÀNG THƯƠNG MẠI",
                headerDisplay: "CHI TIẾT MUA HÀNG THƯƠNG MẠI",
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
                field: "purchaseOrderCode",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Số đơn hàng bán",
                headerDisplay: "Số đơn hàng bán",
                field: "saleOrderNumber",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Người đặt hàng",
                headerDisplay: "Người đặt hàng",
                field: "orderEmployee",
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
                field: "supplier",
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
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Tiền tệ",
                headerDisplay: "Tiền tệ",
                field: "currencyName",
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
      headerText: "Số đơn mua hàng",
      headerDisplay: "Số đơn mua hàng",
      field: "purchaseOrderCode",
      width: 5
    },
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
      headerText: "Mã sản phẩm",
      headerDisplay: "Mã sản phẩm",
      field: "productCode",
      width: 5
    },
    {
      headerText: "Đơn vị tính",
      headerDisplay: "Đơn vị tính",
      field: "unitName",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyName",
      width: 5
    },
    {
      headerText: "Số lượng mua",
      headerDisplay: "Số lượng mua",
      field: "quantity",
      width: 5
    },
    {
      headerText: "Số lượng còn lại",
      headerDisplay: "Số lượng còn lại",
      field: "quantitycl",
      width: 5
    },
    {
      headerText: "Đơn giá",
      headerDisplay: "Đơn giá",
      field: "unitPrice",
      width: 5
    },
    {
      headerText: "Thành tiền",
      headerDisplay: "Thành tiền",
      field: "amount",
      width: 5
    },
    {
      headerText: "Ngày nhận hàng DK",
      headerDisplay: "Ngày nhận hàng DK",
      field: "receiveDateExpected",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Số đơn hàng bán",
      headerDisplay: "Số đơn hàng bán",
      field: "saleOrderNumber",
      width: 5
    },
    {
      headerText: "Khách hàng",
      headerDisplay: "Khách hàng",
      field: "customer",
      width: 5
    },
    {
      headerText: "Kho",
      headerDisplay: "Kho",
      field: "warehouse",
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
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "supplier",
      width: 5
    },
    {
      headerText: "Loại đơn hàng",
      headerDisplay: "Loại đơn hàng",
      field: "orderType",
      width: 5
    },
    {
      headerText: "Người đặt hàng",
      headerDisplay: "Người đặt hàng",
      field: "orderEmployee",
      width: 5
    },
    {
      headerText: "Hình thức mua",
      headerDisplay: "Hình thức mua",
      field: "purchaseForm",
      width: 5
    },
    {
      headerText: "TT đặt hàng",
      headerDisplay: "TT đặt hàng",
      field: "orderStatus",
      width: 5
    },
    {
      headerText: "Ghi chú",
      headerDisplay: "Ghi chú",
      field: "note",
      width: 12
    }
  ]
}