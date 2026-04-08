import { getDataTypeColumnsPrint, getFormatColumnsPrint } from "@src/utility/Utils"
import { columnPurchaseContract } from "./columns"
import { organizationFields, qrCodeFields, vendorFields } from "../shared-modal/function/FieldPrint"

export const defaultPrintSetting: any = {
  name: 'purchaseContract',
  isDefault: true,
  type: 'PurchaseContract',
  resourceCode: 'PurchaseContract',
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
                headerText: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM",
                headerDisplay: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM",
                type: 'text',
                style: {
                  fontSize: 13,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "Độc lập - Tự do - Hạnh phúc",
                headerDisplay: "Độc lập - Tự do - Hạnh phúc",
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
          align: 'center',
          children: [
            [
              {
                headerText: "=====o0o=====",
                headerDisplay: "=====o0o=====",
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
          align: 'center',
          children: [
            [
              {
                headerText: "HỢP ĐỒNG NGUYÊN TẮC",
                headerDisplay: "HỢP ĐỒNG NGUYÊN TẮC",
                type: 'text',
                style: {
                  fontSize: 18,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "Hợp đồng số",
                headerDisplay: "Hợp đồng số",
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
                headerText: "Căn cứ Bộ luật Dân sự số 91/2015/QH13 được Quốc hội thông qua ngày 24/11/2015;",
                headerDisplay: "Căn cứ Bộ luật Dân sự số 91/2015/QH13 được Quốc hội thông qua ngày 24/11/2015;",
                type: 'text',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ],
            [
              {
                headerText: "Căn cứ Luật Thương Mại số 36/2005/QH11 được Quốc hội thông qua ngày 14/06/2005;",
                headerDisplay: "Căn cứ Luật Thương Mại số 36/2005/QH11 được Quốc hội thông qua ngày 14/06/2005;",
                type: 'text',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ],
            [
              {
                headerText: "Căn cứ nhu cầu và khả năng của các bên.",
                headerDisplay: "Căn cứ nhu cầu và khả năng của các bên.",
                type: 'text',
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
          children: [
            [
              {
                headerText: "Hôm nay, ngày 17 tháng 03 năm 2022, đại diện các bên gồm:",
                headerDisplay: "Hôm nay, ngày 17 tháng 03 năm 2022, đại diện các bên gồm:",
                type: 'text',
                style: {
                  fontSize: 11,
                  italic: true
                }
              }
            ],
            [
              {
                headerText: "BÊN A (Bên mua)",
                headerDisplay: "BÊN A (Bên mua)",
                field: 'vendor',
                style: {
                  fontSize: 13,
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
                headerText: "- Địa chỉ",
                headerDisplay: "- Địa chỉ",
                field: 'vendorAddress',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- ĐT",
                headerDisplay: "- ĐT",
                field: 'phone',
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Fax",
                headerDisplay: "Fax",
                field: 'fax',
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Mã số thuế",
                headerDisplay: "- Mã số thuế",
                field: 'taxCode',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Người đại diện",
                headerDisplay: "- Người đại diện",
                field: 'purchaseEmployeeName',
                width: 6,
                style: {
                  fontSize: 11,
                  bold: true
                }
              },
              {
                headerText: "Chức vụ",
                headerDisplay: "Chức vụ",
                field: '',
                width: 6,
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
          children: [
            [
              {
                headerText: "BÊN B (Bên bán)",
                headerDisplay: "BÊN B (Bên bán)",
                field: '',
                style: {
                  fontSize: 13,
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
                headerText: "- Địa chỉ",
                headerDisplay: "- Địa chỉ",
                field: '',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Mã số thuế",
                headerDisplay: "- Mã số thuế",
                field: '',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Điện thoại",
                headerDisplay: "- Điện thoại",
                field: '',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Số tài khoản",
                headerDisplay: "- Số tài khoản",
                field: 'accountNumber',
                width: 12,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Người đại diện",
                headerDisplay: "- Người đại diện",
                field: '',
                width: 6,
                style: {
                  fontSize: 11
                }
              },
              {
                headerText: "Chức vụ",
                headerDisplay: "Chức vụ",
                field: '',
                width: 6,
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Hai bên thỏa thuận ký kết hợp đồng kinh tế mua bán hàng hóa với các điều khoản sau:",
                headerDisplay: "- Hai bên thỏa thuận ký kết hợp đồng kinh tế mua bán hàng hóa với các điều khoản sau:",
                type: 'text',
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
                headerText: "NỘI DUNG HỢP ĐỒNG",
                headerDisplay: "NỘI DUNG HỢP ĐỒNG",
                type: 'text',
                style: {
                  fontSize: 13,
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
                headerText: "Điều 1: Chủng loại, quy cách, số lượng, giá cả.",
                headerDisplay: "Điều 1: Chủng loại, quy cách, số lượng, giá cả.",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Chủng loại: ….",
                headerDisplay: "- Chủng loại: ….",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Quy cách, số lượng được thể hiện trên từng đơn đặt hàng cụ thể mà bên A sẽ gửi cho bên B khi đặt hàng.",
                headerDisplay: "- Quy cách, số lượng được thể hiện trên từng đơn đặt hàng cụ thể mà bên A sẽ gửi cho bên B khi đặt hàng.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Giá cả: thỏa thuận giữa 2 bên tại thời điểm đặt hàng.",
                headerDisplay: "- Giá cả: thỏa thuận giữa 2 bên tại thời điểm đặt hàng.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Xác nhận đơn hàng: Báo giá của bên B được bên A xác nhận qua email, fax… coi như đơn đặt hàng và không được hủy khi không có sự đồng ý của hai bên bằng văn bản.",
                headerDisplay: "- Xác nhận đơn hàng: Báo giá của bên B được bên A xác nhận qua email, fax… coi như đơn đặt hàng và không được hủy khi không có sự đồng ý của hai bên bằng văn bản.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Khối lượng từng đơn hàng là khối lượng thực tế được xác định theo phiếu giao hàng và bàn cân.",
                headerDisplay: "- Khối lượng từng đơn hàng là khối lượng thực tế được xác định theo phiếu giao hàng và bàn cân.",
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
          children: [
            [
              {
                headerText: "Điều 2: Giao hàng",
                headerDisplay: "Điều 2: Giao hàng",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Thời gian giao hàng: …. ngày kể từ ngày nhận được đơn đặt hàng.",
                headerDisplay: "- Thời gian giao hàng: …. ngày kể từ ngày nhận được đơn đặt hàng.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Giao hàng tại kho bên A",
                headerDisplay: "- Giao hàng tại kho bên A",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Trong trường hợp Bên B giao hàng chậm quá 3 ngày mà không có lý do chính đáng, Bên A có quyền từ chối nhận hàng và yêu cầu bồi thường thiệt hại.",
                headerDisplay: "- Trong trường hợp Bên B giao hàng chậm quá 3 ngày mà không có lý do chính đáng, Bên A có quyền từ chối nhận hàng và yêu cầu bồi thường thiệt hại.",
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
          children: [
            [
              {
                headerText: "Điều 3: Phương thức thanh toán",
                headerDisplay: "Điều 3: Phương thức thanh toán",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Bên A thanh toán cho bên B vào ngày 25 của tháng kế tiếp kể từ ngày xuất hóa đơn và nhận đầy đủ chứng từ có liên quan.",
                headerDisplay: "- Bên A thanh toán cho bên B vào ngày 25 của tháng kế tiếp kể từ ngày xuất hóa đơn và nhận đầy đủ chứng từ có liên quan.",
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
          children: [
            [
              {
                headerText: "Điều 4: Trách nhiệm các bên.",
                headerDisplay: "Điều 4: Trách nhiệm các bên.",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "1/ Trách nhiệm của bên A.",
                headerDisplay: "1/ Trách nhiệm của bên A.",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Bên A có trách nhiệm nhận hết số hàng trên đơn hàng đã xác nhận với bên B. Bên A sẽ không nhận hàng nếu có hàng không phải trong danh mục đơn đặt hàng mà bên A đã gửi cho bên B.",
                headerDisplay: "- Bên A có trách nhiệm nhận hết số hàng trên đơn hàng đã xác nhận với bên B. Bên A sẽ không nhận hàng nếu có hàng không phải trong danh mục đơn đặt hàng mà bên A đã gửi cho bên B.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên A có nghĩa vụ kiểm tra hàng hóa về số lượng, chất lượng, quy cách tại thời điểm nhận hàng. Nếu hàng hóa không đáp ứng yêu cầu, Bên A từ chối nhận hàng hoặc/và yêu cầu bên B đổi/trả, bổ sung kịp thời.",
                headerDisplay: "- Bên A có nghĩa vụ kiểm tra hàng hóa về số lượng, chất lượng, quy cách tại thời điểm nhận hàng. Nếu hàng hóa không đáp ứng yêu cầu, Bên A từ chối nhận hàng hoặc/và yêu cầu bên B đổi/trả, bổ sung kịp thời.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Thanh toán toàn bộ giá trị hàng hóa theo đúng thời hạn.",
                headerDisplay: "- Thanh toán toàn bộ giá trị hàng hóa theo đúng thời hạn.",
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
          children: [
            [
              {
                headerText: "2/ Trách nhiệm của bên B",
                headerDisplay: "2/ Trách nhiệm của bên B",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Bảo đảm giao hàng theo đúng quy cách, số lượng mà bên A đã đặt",
                headerDisplay: "- Bảo đảm giao hàng theo đúng quy cách, số lượng mà bên A đã đặt",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên B phải chịu mọi chi phí và rủi ro liên quan đến việc đổi, trả hàng do không đáp ứng yêu cầu chất lượng, quy cách đã cam kết",
                headerDisplay: "- Bên B phải chịu mọi chi phí và rủi ro liên quan đến việc đổi, trả hàng do không đáp ứng yêu cầu chất lượng, quy cách đã cam kết",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bảo đảm chứng từ hợp lệ cho hàng hóa được lưu thông đi đường đúng theo pháp luật quy định.",
                headerDisplay: "- Bảo đảm chứng từ hợp lệ cho hàng hóa được lưu thông đi đường đúng theo pháp luật quy định.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bảo đảm giao hàng theo đúng thời gian quy định trong hợp đồng",
                headerDisplay: "- Bảo đảm giao hàng theo đúng thời gian quy định trong hợp đồng",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Chỉ chịu trách nhiệm về chất lượng thép trước khi xử lý nhiệt. Đảm bảo cung cấp thép đúng nguồn như thông tin trong báo giá đã ký.",
                headerDisplay: "- Chỉ chịu trách nhiệm về chất lượng thép trước khi xử lý nhiệt. Đảm bảo cung cấp thép đúng nguồn như thông tin trong báo giá đã ký.",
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
          children: [
            [
              {
                headerText: "Điều 5: Phạt vi phạm hợp đồng",
                headerDisplay: "Điều 5: Phạt vi phạm hợp đồng",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "Trong quá trình thực hiện hợp đồng, nếu một Bên có một/ một số/ toàn bộ hành vi vi phạm quyền và nghĩa vụ của mình bao gồm các hành vi:",
                headerDisplay: "Trong quá trình thực hiện hợp đồng, nếu một Bên có một/ một số/ toàn bộ hành vi vi phạm quyền và nghĩa vụ của mình bao gồm các hành vi:",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên B giao hàng trễ hạn theo thỏa thuận, muộn nhất trong vòng 1 ngày tính từ thời gian đến lịch giao hàng, bên B có trách nhiệm nộp phạt một khoản phạt vi phạm cho bên A. Giá trị khoản phạt được tính từ ngày thứ 2 bằng 0.07%/ngày cho tổng giá trị phần hợp đồng bị vi phạm nhưng không quá 8% giá trị đơn hàng vi phạm.",
                headerDisplay: "- Bên B giao hàng trễ hạn theo thỏa thuận, muộn nhất trong vòng 1 ngày tính từ thời gian đến lịch giao hàng, bên B có trách nhiệm nộp phạt một khoản phạt vi phạm cho bên A. Giá trị khoản phạt được tính từ ngày thứ 2 bằng 0.07%/ngày cho tổng giá trị phần hợp đồng bị vi phạm nhưng không quá 8% giá trị đơn hàng vi phạm.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên B giao sai hoặc nhầm hàng thì bên B phải có trách nhiệm đổi hàng kịp thời cho bên A, hoặc nếu trường hợp bên B không cung cấp được hàng kịp thời hoặc không có hàng thay thế đúng tiêu chuẩn bên A yêu cầu thì bên A sẽ mua hàng của nhà cung cấp khác và bên B phải chịu trách nhiệm thanh toán số tiền đó, đồng thời bên B chịu một khoản phạt hợp đồng là 5% giá trị đơn hàng lỗi.",
                headerDisplay: "- Bên B giao sai hoặc nhầm hàng thì bên B phải có trách nhiệm đổi hàng kịp thời cho bên A, hoặc nếu trường hợp bên B không cung cấp được hàng kịp thời hoặc không có hàng thay thế đúng tiêu chuẩn bên A yêu cầu thì bên A sẽ mua hàng của nhà cung cấp khác và bên B phải chịu trách nhiệm thanh toán số tiền đó, đồng thời bên B chịu một khoản phạt hợp đồng là 5% giá trị đơn hàng lỗi.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên B giao hàng chậm quá 07 ngày làm việc mà không có lý do chính đáng, Bên A có quyền đơn phương chấm dứt hợp đồng và yêu cầu Bên B chịu mọi thiệt hại phát sinh đồng thời hoàn trả hoặc/và bồi thường theo quy định của hợp đồng và pháp luật.",
                headerDisplay: "- Bên B giao hàng chậm quá 07 ngày làm việc mà không có lý do chính đáng, Bên A có quyền đơn phương chấm dứt hợp đồng và yêu cầu Bên B chịu mọi thiệt hại phát sinh đồng thời hoàn trả hoặc/và bồi thường theo quy định của hợp đồng và pháp luật.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Bên A không thanh toán đúng hạn như đã cam kết: muộn nhất trong vòng 01 ngày kể từ ngày đến hạn thanh toán mà bên A chưa chuyển tiền thanh toán cho bên B thì bên A phải chịu lãi suất ngân hàng bắt đầu từ ngày thứ 02 với lãi suất 0.07%/ngày, cho đến khi bên A thanh toán hết số công nợ cho bên B nhưng không quá 8% giá trị hợp đồng vi phạm. Quy định phạt lãi khi chậm thanh toán này có giá trị tương tự đối với trường hợp Bên B chậm thanh toán khi có yêu cầu hoàn tiền hoặc bồi thường cho Bên A",
                headerDisplay: "- Bên A không thanh toán đúng hạn như đã cam kết: muộn nhất trong vòng 01 ngày kể từ ngày đến hạn thanh toán mà bên A chưa chuyển tiền thanh toán cho bên B thì bên A phải chịu lãi suất ngân hàng bắt đầu từ ngày thứ 02 với lãi suất 0.07%/ngày, cho đến khi bên A thanh toán hết số công nợ cho bên B nhưng không quá 8% giá trị hợp đồng vi phạm. Quy định phạt lãi khi chậm thanh toán này có giá trị tương tự đối với trường hợp Bên B chậm thanh toán khi có yêu cầu hoàn tiền hoặc bồi thường cho Bên A",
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
          children: [
            [
              {
                headerText: "Điều 6: Điều khoản chung",
                headerDisplay: "Điều 6: Điều khoản chung",
                type: 'text',
                style: {
                  fontSize: 11,
                  bold: true
                }
              }
            ],
            [
              {
                headerText: "- Hai bên có trách nhiệm thực hiện nghiêm chỉnh các điều khoản ghi trong hợp đồng.",
                headerDisplay: "- Hai bên có trách nhiệm thực hiện nghiêm chỉnh các điều khoản ghi trong hợp đồng.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Trong quá trình thực hiện nếu bên nào gặp khó khăn phải thông báo bằng văn bản cho bên kia biết để bàn bạc cùng giải quyết trên tinh thần hợp tác. Nếu bên nào vi phạm hợp đồng làm thiệt hại đến lợi ích vật chất của bên kia thì phải bồi thường mọi tổn thất phát sinh.",
                headerDisplay: "- Trong quá trình thực hiện nếu bên nào gặp khó khăn phải thông báo bằng văn bản cho bên kia biết để bàn bạc cùng giải quyết trên tinh thần hợp tác. Nếu bên nào vi phạm hợp đồng làm thiệt hại đến lợi ích vật chất của bên kia thì phải bồi thường mọi tổn thất phát sinh.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Trong trường hợp xảy ra sự kiện bất khả kháng, mỗi bên phải thông báo cho bên kia trong vòng 03 ngày kể từ khi xảy ra sự kiện, và phải thực hiện các biện pháp cần thiết để giảm thiểu thiệt hại phát sinh do sự kiện bất khả kháng gây ra.",
                headerDisplay: "- Trong trường hợp xảy ra sự kiện bất khả kháng, mỗi bên phải thông báo cho bên kia trong vòng 03 ngày kể từ khi xảy ra sự kiện, và phải thực hiện các biện pháp cần thiết để giảm thiểu thiệt hại phát sinh do sự kiện bất khả kháng gây ra.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Trong trường hợp một bên vi phạm nghiêm trọng nghĩa vụ của mình theo hợp đồng, bên kia có quyền đơn phương chấm dứt hợp đồng trước thời hạn, đồng thời yêu cầu bồi thường thiệt hại phát sinh.",
                headerDisplay: "- Trong trường hợp một bên vi phạm nghiêm trọng nghĩa vụ của mình theo hợp đồng, bên kia có quyền đơn phương chấm dứt hợp đồng trước thời hạn, đồng thời yêu cầu bồi thường thiệt hại phát sinh.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Trường hợp có tranh chấp mà hai bên không đạt được thỏa thuận thì tranh chấp sẽ được giải quyết tại tòa án kinh tế TP. Hà Nội theo pháp luật hiện hành của Nhà nước Việt Nam, phán quyết của của tòa án là bắt buộc thực hiện đối với cả hai bên, bên nào sai phải chịu toàn bộ phí tổn.",
                headerDisplay: "- Trường hợp có tranh chấp mà hai bên không đạt được thỏa thuận thì tranh chấp sẽ được giải quyết tại tòa án kinh tế TP. Hà Nội theo pháp luật hiện hành của Nhà nước Việt Nam, phán quyết của của tòa án là bắt buộc thực hiện đối với cả hai bên, bên nào sai phải chịu toàn bộ phí tổn.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Hợp đồng này có hiệu lực kể từ ngày kí, đến hết ngày 28 tháng 02 năm 2023 Sau 10 ngày khi hợp đồng hết hiệu lực, nếu hai bên không có tranh chấp, không có gì thay đổi thì xem như hợp đồng tự động gia hạn cho các năm tiếp theo.",
                headerDisplay: "- Hợp đồng này có hiệu lực kể từ ngày kí, đến hết ngày 28 tháng 02 năm 2023 Sau 10 ngày khi hợp đồng hết hiệu lực, nếu hai bên không có tranh chấp, không có gì thay đổi thì xem như hợp đồng tự động gia hạn cho các năm tiếp theo.",
                type: 'text',
                style: {
                  fontSize: 11
                }
              }
            ],
            [
              {
                headerText: "- Hợp đồng này được lập thành 02 bản có giá trị như nhau, mỗi bên giữ 01 bản.",
                headerDisplay: "- Hợp đồng này được lập thành 02 bản có giá trị như nhau, mỗi bên giữ 01 bản.",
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
          type: 'signature',
          signature: {
            setting: {
              title: "Thông tin chữ ký",
              reportSigning: 1,
              loginSigning: 1,
              detail: [
                {
                  code: "Director",
                  position: "ĐẠI DIỆN BÊN A",
                  name: "",
                  title: "ĐẠI DIỆN BÊN A"
                },
                {
                  code: "Treasurer",
                  position: "ĐẠI DIỆN BÊN B",
                  name: "",
                  title: "ĐẠI DIỆN BÊN B"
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
    ...organizationFields,
    ...vendorFields,
    ...qrCodeFields,
    {
      headerText: "Số hợp đồng",
      headerDisplay: "Số hợp đồng",
      field: "code",
      width: 5
    },
    {
      headerText: "Nhà cung cấp",
      headerDisplay: "Nhà cung cấp",
      field: "vendor",
      width: 5
    },
    {
      headerText: "Địa chỉ",
      headerDisplay: "Địa chỉ",
      field: "vendorAddress",
      width: 12
    },
    {
      headerText: "Mã số thuế",
      headerDisplay: "Mã số thuế",
      field: "taxCode",
      width: 5
    },
    {
      headerText: "Người liên hệ",
      headerDisplay: "Người liên hệ",
      field: "vendorContactName",
      width: 5
    },
    {
      headerText: "Trích yếu",
      headerDisplay: "Trích yếu",
      field: "abstractText",
      width: 12
    },
    {
      headerText: "Điều khoản thanh toán",
      headerDisplay: "Điều khoản thanh toán",
      field: "paymentTermName",
      width: 5
    },
    {
      headerText: "Hạn giao hàng",
      headerDisplay: "Hạn giao hàng",
      field: "deliveryDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Số tài khoản",
      headerDisplay: "Số tài khoản",
      field: "accountNumber",
      width: 5
    },
    {
      headerText: "Ngân hàng",
      headerDisplay: "Ngân hàng",
      field: "bankCode",
      width: 5
    },
    {
      headerText: "Chi nhánh",
      headerDisplay: "Chi nhánh",
      field: "bankBranch",
      width: 12
    },
    {
      headerText: "Loại hợp đồng",
      headerDisplay: "Loại hợp đồng",
      field: "contractTypeName",
      width: 5
    },
    {
      headerText: "Đối tượng kê khai thuế",
      headerDisplay: "Đối tượng kê khai thuế",
      field: "objectDeclareTax",
      width: 5
    },
    {
      headerText: "Hình thức mua",
      headerDisplay: "Hình thức mua",
      field: "purchaseForm",
      width: 5
    },
    {
      headerText: "Tiền tệ",
      headerDisplay: "Tiền tệ",
      field: "currencyCode",
      width: 5
    },
    {
      headerText: "Ngày ký",
      headerDisplay: "Ngày ký",
      field: "signDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày bắt đầu",
      headerDisplay: "Ngày bắt đầu",
      field: "startDate",
      dataType: "date",
      format: "dd/MM/yyyy",
      width: 5
    },
    {
      headerText: "Ngày kết thúc",
      headerDisplay: "Ngày kết thúc",
      field: "endDate",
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
      headerText: "Đơn vị thanh toán",
      headerDisplay: "Đơn vị thanh toán",
      field: "paymentUnit",
      width: 5
    },
    {
      headerText: "Người mua hàng",
      headerDisplay: "Người mua hàng",
      field: "purchaseEmployeeName",
      width: 5
    },
    {
      headerText: "Giá trị hợp đồng",
      headerDisplay: "Giá trị hợp đồng",
      field: "totalAmount",
      width: 5
    },
    {
      headerText: "Điều khoản hợp đồng",
      headerDisplay: "Điều khoản hợp đồng",
      field: "contractTermName",
      width: 5
    },
    {
      headerText: "Nội dung điều khoản hợp đồng",
      headerDisplay: "Nội dung điều khoản hợp đồng",
      field: "contractTermContent",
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
      field: 'purchaseContractDetail',
      headerText: 'Chi tiết hợp đồng mua hàng',
      columns: columnPurchaseContract().map((item: any) => ({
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