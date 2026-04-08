export const defaultPrintSetting: any = {
  name: 'Vendor',
  isDefault: true,
  type: 'Vendor',
  resourceCode: 'Vendor',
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
                headerText: "NHÀ CUNG CẤP",
                headerDisplay: "NHÀ CUNG CẤP",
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
                headerText: "Ngành nghề kinh doanh",
                headerDisplay: "Ngành nghề kinh doanh",
                field: "businessSector",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Số điện thoại",
                headerDisplay: "Số điện thoại",
                field: "phone",
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Email",
                headerDisplay: "Email",
                field: "email",
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Website",
                headerDisplay: "Website",
                field: "website",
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
                field: "address",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Ngày thành lập",
                headerDisplay: "Ngày thành lập",
                field: "establishedDate",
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
      headerText: "Mã nhà cung cấp",
      headerDisplay: "Mã nhà cung cấp",
      field: "code",
      width: 5
    },
    {
      headerText: "Tên viết tắt",
      headerDisplay: "Tên viết tắt",
      field: "shortName",
      width: 5
    },
    {
      headerText: "Tên nhà cung cấp",
      headerDisplay: "Tên nhà cung cấp",
      field: "name",
      width: 5
    },
    {
      headerText: "Nhóm nhà cung cấp",
      headerDisplay: "Nhóm nhà cung cấp",
      field: "scopeName",
      width: 5
    },
    {
      headerText: "Quy mô nhân viên",
      headerDisplay: "Quy mô nhân viên",
      field: "companySize",
      width: 5
    },
    {
      headerText: "Số điện thoại",
      headerDisplay: "Số điện thoại",
      field: "phone",
      width: 5
    },
    {
      headerText: "Fax",
      headerDisplay: "Fax",
      field: "fax",
      width: 5
    },
    {
      headerText: "Ngày thành lập",
      headerDisplay: "Ngày thành lập",
      field: "establishedDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngành nghề kinh doanh",
      headerDisplay: "Ngành nghề kinh doanh",
      field: "businessSector",
      width: 5
    },
    {
      headerText: "Quy mô vốn",
      headerDisplay: "Quy mô vốn",
      field: "capital",
      width: 5
    },
    {
      headerText: "Email",
      headerDisplay: "Email",
      field: "email",
      width: 5
    },
    {
      headerText: "Website",
      headerDisplay: "Website",
      field: "website",
      width: 5
    },
    {
      headerText: "Nhân viên mua hàng",
      headerDisplay: "Nhân viên mua hàng",
      field: "purchaseEmployeeName",
      width: 5
    },
    {
      headerText: "Quốc gia",
      headerDisplay: "Quốc gia",
      field: "country",
      width: 5
    },
    {
      headerText: "Tỉnh/Thành phố",
      headerDisplay: "Tỉnh/Thành phố",
      field: "province",
      width: 5
    },
    {
      headerText: "Quận/Huyện",
      headerDisplay: "Quận/Huyện",
      field: "district",
      width: 5
    },
    {
      headerText: "Phường/Xã",
      headerDisplay: "Phường/Xã",
      field: "ward",
      width: 5
    },
    {
      headerText: "Địa chỉ",
      headerDisplay: "Địa chỉ",
      field: "address",
      width: 12
    },
    {
      headerText: "Giới tính",
      headerDisplay: "Giới tính",
      field: "gender",
      width: 5
    },
    {
      headerText: "Ngày sinh",
      headerDisplay: "Ngày sinh",
      field: "bỉthday",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Số CCCD",
      headerDisplay: "Số CCCD",
      field: "idNumber",
      width: 5
    },
    {
      headerText: "Ngày cấp CCCD",
      headerDisplay: "Ngày cấp CCCD",
      field: "dateOfIssuanceId",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Nơi cấp CCCD",
      headerDisplay: "Nơi cấp CCCD",
      field: "placeOfIssuanceId",
      width: 12
    },
    {
      headerText: "Mã số thuế",
      headerDisplay: "Mã số thuế",
      field: "taxCode",
      width: 5
    },
    {
      headerText: "Thời gian giao hàng",
      headerDisplay: "Thời gian giao hàng",
      field: "deliveryDateText",
      width: 5
    },
    {
      headerText: "Sản phẩm dịch vụ chính",
      headerDisplay: "Sản phẩm dịch vụ chính",
      field: "mainService",
      width: 5
    },
    {
      headerText: "Điều khoản thanh toán",
      headerDisplay: "Điều khoản thanh toán",
      field: "paymentTermName",
      width: 5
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
      width: 5
    },
    {
      headerText: "Điều kiện giao hàng",
      headerDisplay: "Điều kiện giao hàng",
      field: "deliveryConditionId",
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