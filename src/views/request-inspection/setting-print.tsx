export const defaultPrintSetting: any = {
  name: 'Request inspection',
  isDefault: true,
  type: 'RequestInspection',
  resourceCode: 'RequestInspection',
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
                headerText: "YÊU CẦU KIỂM TRA",
                headerDisplay: "YÊU CẦU KIỂM TRA",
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
                headerText: "Số đề nghị nhập",
                headerDisplay: "Số đề nghị nhập",
                field: "importCode",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Người kiểm tra",
                headerDisplay: "Người kiểm tra",
                field: "tester",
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
                headerText: "Ngày kiểm tra",
                headerDisplay: "Ngày kiểm tra",
                field: "date",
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
      headerText: "Số đơn mua hàng",
      headerDisplay: "Số đơn mua hàng",
      field: "poCode",
      width: 5
    },
    {
      headerText: "Số đề nghị nhập",
      headerDisplay: "Số đề nghị nhập",
      field: "importCode",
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
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendorName",
      width: 5
    },
    {
      headerText: "Số lượng ĐH",
      headerDisplay: "Số lượng ĐH",
      field: "quantity",
      width: 5
    },
    {
      headerText: "Số lượng YC kiểm tra",
      headerDisplay: "Số lượng YC kiểm tra",
      field: "quantityRequest",
      width: 5
    },
    {
      headerText: "SL hàng về thực tế",
      headerDisplay: "SL hàng về thực tế",
      field: "quantityActual",
      width: 5
    },
    {
      headerText: "Số lượng OK",
      headerDisplay: "Số lượng OK",
      field: "quantityOk",
      width: 5
    },
    {
      headerText: "Số lượng NG",
      headerDisplay: "Số lượng NG",
      field: "quantityNg",
      width: 5
    },
    {
      headerText: "ĐVT",
      headerDisplay: "ĐVT",
      field: "unitName",
      width: 5
    },
    {
      headerText: "Kho",
      headerDisplay: "Kho",
      field: "warehouseName",
      width: 5
    },
    {
      headerText: "Đơn giá",
      headerDisplay: "Đơn giá",
      field: "unitPrice",
      width: 5
    },
    {
      headerText: "Tần suất kiểm tra",
      headerDisplay: "Tần suất kiểm tra",
      field: "frequency",
      width: 5
    },
    {
      headerText: "Nội dung kiểm tra",
      headerDisplay: "Nội dung kiểm tra",
      field: "content",
      width: 12
    },
    {
      headerText: "Phương pháp kiểm tra",
      headerDisplay: "Phương pháp kiểm tra",
      field: "method",
      width: 5
    },
    {
      headerText: "Tiêu chuẩn kiểm tra",
      headerDisplay: "Tiêu chuẩn kiểm tra",
      field: "standard",
      width: 5
    },
    {
      headerText: "Kết quả kiểm tra",
      headerDisplay: "Kết quả kiểm tra",
      field: "result",
      width: 5
    },
    {
      headerText: "Người kiểm tra",
      headerDisplay: "Người kiểm tra",
      field: "tester",
      width: 5
    },
    {
      headerText: "Ngày kiểm tra",
      headerDisplay: "Ngày kiểm tra",
      field: "date",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Lý do NG",
      headerDisplay: "Lý do NG",
      field: "reason",
      width: 12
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
      width: 12
    },
    {
      headerText: "Ý kiến",
      headerDisplay: "Ý kiến",
      field: "opinion",
      width: 12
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
  ]
}