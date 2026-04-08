export const defaultPrintSetting: any = {
  name: 'Purchase recommend',
  isDefault: true,
  type: 'purchaserecommend',
  resourceCode: 'purchaserecommend',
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
                headerText: "ĐỀ XUẤT MUA HÀNG",
                headerDisplay: "ĐỀ XUẤT MUA HÀNG",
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
                headerText: "Số phiếu",
                headerDisplay: "Số phiếu",
                field: "code",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Người tạo",
                headerDisplay: "Người tạo",
                field: "createdByName",
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "Ngày tạo",
                headerDisplay: "Ngày tạo",
                field: "createdDate",
                dataType: 'date',
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Loại tiền",
                headerDisplay: "Loại tiền",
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
      headerText: "Số phiếu",
      headerDisplay: "Số phiếu",
      field: "code",
      width: 5
    },
    {
      headerText: "Ngày tạo",
      headerDisplay: "Ngày tạo",
      field: "createdDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Người tạo",
      headerDisplay: "Người tạo",
      field: "createdByName",
      width: 5
    },
    {
      headerText: "Loại tiền",
      headerDisplay: "Loại tiền",
      field: "currencyName",
      width: 5
    },
    {
      headerText: "Trạng thái",
      headerDisplay: "Trạng thái",
      field: "statusName",
      width: 5
    },
    {
      headerText: "Ý kiến",
      headerDisplay: "Ý kiến",
      field: "approveComment",
      width: 5
    }
  ]
}