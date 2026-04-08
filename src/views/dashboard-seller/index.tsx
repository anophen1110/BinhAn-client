import { Responsive } from "react-grid-layout"
import { withSize } from "react-sizeme"
import CardStyle from "./components/CardStyle"
import { Card } from "reactstrap"
import { ApexChartDonut } from "@components/charts"
import { TriangleAlert } from 'lucide-react'
import 'react-grid-layout/css/styles.css'
import GaugeComponent from 'react-gauge-component'
import { convertToLocalDate, findItem, formatCompactNumber, formatDate, getCurrentOrganizationId, loginId, numericFormatted, renderLink } from "@src/utility/Utils"
import { useEffect, useState } from "react"
import { listFilterDate } from "@esvndev/es-react-table-interface"
import { useTranslation } from "react-i18next"
import api from "@src/infra/api"
import { colors, filterListDate, layouts, settingChartPie, settingChartPie2, settingChartPie3, settingChartPie4 } from "./func"
import defaultImage from '@src/assets/images/avatars/no-image.jpg'
import defaultProduct from '@src/assets/images/avatars/default-pro.jpg'
import { typeDecimal } from "@components/es-external-interface/src/func"
import { userSubject } from "@src/configs/acl/ability"
import { CDN_URL_VIEW } from "@src/domain/constants"

const DashboardSeller = (props: any) => {
  const { t } = useTranslation()

  const { width } = props.size

  const rowHeight = 25

  const [data, setData] = useState({
    gia_tri_mua_hang: {
      name: 'PurchaseGoodValue',
      value: 0,
      diff: 0,
      diff_per: 0
    },
    cong_no_phai_tra: {
      name: 'Accounts Payable',
      value: 0,
      diff: 0,
      diff_per: 0
    },
    tong_tien_da_thanh_toan: {
      name: 'totalAmountPaid',
      value: 0,
      diff: 0,
      diff_per: 0
    },
    tong_tien_con_phai_tra: {
      name: 'Amount payable',
      value: 0,
      diff: 0,
      diff_per: 0
    },
    onTimeDeliveryRate: {
      enoughValue: 0,
      correctValue: 0
    },
    trang_thai_don_hang: [],
    san_pham_cho_mua: [],
    canh_bao_can_xu_ly: [],
    top_10_vendor: [],
    countPOwithPurchaseForm: [],
    count_PO_with_Content: [],
    hang_sap_ve: []
  })
  const defaultPara = {
    date: findItem(listFilterDate(), 'value', 3)
  }
  const [paraCount, setParaCount] = useState({
    date: defaultPara.date
  })

  const list1 = [
    'onTimeDeliveryRate',
    'gia_tri_mua_hang',
    'cong_no_phai_tra',
    'tong_tien_da_thanh_toan',
    'tong_tien_con_phai_tra'
  ]
  const list2 = [
    'canh_bao_can_xu_ly',
    'top_10_vendor',
    'count_PO_with_Content',
    'countPOwithPurchaseForm',
    'trang_thai_don_hang'
  ]
  const getData = (type: string, para: any) => {
    api.dashboardApi.dashboardOverviewApi({
      TypeDashboard: 'dashboard-seller',
      JData: JSON.stringify({
        type,
        startDate: convertToLocalDate(para?.date?.type?.[0]),
        endDate: convertToLocalDate(para?.date?.type?.[1]),
        organizationId: getCurrentOrganizationId(),
        loginId
      })
    }).then((rs) => {
      const obj: any = {}
      Object.entries(rs ?? {}).forEach(
        ([name, value]: any) => {
          if (list1.includes(name)) {
            obj[name] = JSON.parse(value ?? '{}')
          } else if (name === 'san_pham_cho_mua') {
            obj[name] = JSON.parse(value ?? '[]')?.filter((a: any) => a.sortOrder !== 0)?.map((a: any) => ({ ...a, category: t(a.category) }))
          } else if (list2.includes(name)) {
            obj[name] = JSON.parse(value ?? '[]')?.map((a: any) => ({ ...a, name: t(a.name), category: t(a.category) }))
          } else {
            obj[name] = JSON.parse(value ?? '[]')
          }
        })
      setData((prev) => ({ ...prev, ...obj }))
    })
  }

  useEffect(() => {
    getData('', paraCount)
  }, [paraCount])

  return (
    <div>
      <div className="d-flex dashboard-seller" style={{ height: 'calc(100% - 180px)' }}>
        <div style={{
          flex: 1,
          overflow: 'hidden'
        }}>
          <Responsive
            className="layout grid-layout"
            width={width}
            autoSize={true}
            layouts={layouts}
            isDraggable={false}
            isResizable={false}
            rowHeight={rowHeight}
            compactType={"vertical"}
            isBounded={true}
            breakpoints={{ lg: 1200, md: 992, sm: 768, xs: 640, xxs: 0 }}
            cols={{ lg: 12, md: 12, sm: 6, xs: 3, xxs: 3 }}
            isDroppable={false}
            draggableHandle=".apexcharts-title-text"
          >
            <div className="d-flex flex-column gap-75 justify-content-between" key={'1'} >
             
              <Card className="w-100" key={'1'}>
                <div style={{ marginLeft: 'auto', marginBottom: 'auto', marginTop: 10 }}>
                  {filterListDate({ para: paraCount, setPara: setParaCount, t })}
                </div>
              </Card>

              <Card className="w-100 pt-1 pb-1">
                <div className="card-count-wrapper">
                  <CardStyle
                    color="#862b2b"
                    bgcColor={['#3c9ae6', '#4445e7']}
                    icon={'ShoppingCart'}
                    title={t(data?.gia_tri_mua_hang?.name ?? 'PurchaseGoodValue')}
                    value={data?.gia_tri_mua_hang?.value}
                    percentColor={10}
                    percent={data?.gia_tri_mua_hang?.diff_per}
                    diff_value={data?.gia_tri_mua_hang?.diff}
                    fomat={{
                      suffix: '₫'
                    }}
                  />
                  <CardStyle
                    color="#862b2b"
                    bgcColor={['#0e9039', '#1e9746']}
                    icon={'DollarSign'}
                    title={t(data?.cong_no_phai_tra?.name ?? 'Accounts Payable')}
                    value={data?.cong_no_phai_tra?.value}
                    percentColor={87}
                    percent={data?.cong_no_phai_tra?.diff_per}
                    diff_value={data?.cong_no_phai_tra?.diff}
                    fomat={{
                      suffix: '₫'
                    }}
                  />
                  <CardStyle
                    color="#862b2b"
                    bgcColor={['#ea916e', '#ea916e']}
                    icon={'Clipboard'}
                    title={t(data?.tong_tien_da_thanh_toan?.name ?? 'totalAmountPaid')}
                    value={data?.tong_tien_da_thanh_toan?.value}
                    percent={data?.tong_tien_da_thanh_toan?.diff_per}
                    diff_value={data?.tong_tien_da_thanh_toan?.diff}
                    percentColor={87}
                    fomat={{
                      suffix: '₫'
                    }}

                  />
                  <CardStyle
                    color="#862b2b"
                    bgcColor={['#45a9e8', '#51aee9']}
                    icon={'CreditCard'}
                    title={t(data?.tong_tien_con_phai_tra?.name ?? 'totalAmountPaid')}
                    value={data?.tong_tien_con_phai_tra?.value ?? 0}

                    percentColor={87}
                    showProgress={false}
                    percent={data?.tong_tien_con_phai_tra?.diff_per}
                    diff_value={data?.tong_tien_con_phai_tra?.diff}
                    fomat={{
                      suffix: '₫'
                    }}
                  />
                </div>
              </Card>

            </div>

            {/* -------- */}
            <div key={'2'}>
              <Card className="p-50 h-100" style={{}}>

                <div style={{ height: '100%' }}>
                  <ApexChartDonut<any>
                    chartId={'1'}
                    toolbar={false}
                    series={data?.san_pham_cho_mua}
                    categoryKey={settingChartPie.categoryKey ?? ('' as any)}
                    columns={settingChartPie.columns as any}
                    showTooltip={settingChartPie.showTooltip}
                    // theme
                    title={settingChartPie.title}
                    // subtitle={settingChartPie.subtitle}
                    // colors={settingChartPie.colors ?? []}
                    showDataLabels={settingChartPie.showDataLabels}

                    // Legend
                    colors={colors}

                    showLegend={settingChartPie.showLegend}
                    legendPosition={settingChartPie.legendPosition as any}
                    legendFormatter={settingChartPie.legendFormatter}
                  // showTotal
                  // totalValue={85}
                  // totalLabel={'Tổng quan'}
                  />
                </div>


              </Card>
            </div>

            <div key={'3'}>
              <Card className="p-50 h-100" style={{}}>

                <div style={{ height: '100%' }}>
                  <ApexChartDonut<any>
                    chartId={'1'}
                    toolbar={false}
                    series={data.trang_thai_don_hang}
                    categoryKey={settingChartPie2.categoryKey ?? ('' as any)}
                    columns={settingChartPie2.columns as any}
                    showTooltip={settingChartPie2.showTooltip}
                    // theme
                    title={settingChartPie2.title}
                    // subtitle={settingChartPie.subtitle}
                    // colors={settingChartPie.colors ?? []}
                    showDataLabels={settingChartPie2.showDataLabels}

                    // Legend
                    colors={colors}
                    showTotal={true}
                    showLegend={settingChartPie2.showLegend}
                    legendPosition={settingChartPie2.legendPosition}
                    legendFormatter={settingChartPie2.legendFormatter}
                  // showTotal
                  // totalValue={85}
                  // totalLabel={'Tổng quan'}
                  />
                </div>


              </Card>
            </div>

            <div key='4'>


              <Card className="p-1 h-100" style={{}}>

                <div className="d-flex justify-content-between">
                  <span><b>{t('On-time delivery rate')}</b></span>
                </div>
                <GaugeComponent
                  value={data.onTimeDeliveryRate.enoughValue}
                  arc={{
                    nbSubArcs: 3,
                    colorArray: ["#00bcd4", "#2196f3", "#3f51b5"],
                    width: 0.19,
                    padding: 0,
                    cornerRadius: 0,
                    padEndpoints: true,
                    subArcsStrokeWidth: 0,
                    effects: { glow: false, innerShadow: false },
                    subArcs: [],
                    outerArc: { cornerRadius: 0, padding: 0, width: 0 },
                    emptyColor: "#DBE0E9"
                  }}
                  labels={{
                    valueLabel: {
                      style: { fontSize: "20px" },
                      // eslint-disable-next-line no-return-assign
                      formatTextValue: e => (e >= 1e3 ? (e /= 1e3, Number.isInteger(e) ? `${e.toFixed(0)} %` : `${e.toFixed(1)}%`) : `${e.toFixed(0)} %`),
                      offsetY: -60,
                      multiPointerDisplay: "primary",
                      hide: false,
                      matchColorWithArc: true,
                      animateValue: false,
                      offsetX: 0

                    },
                    tickLabels: {
                      type: "outer",
                      ticks: [
                        { value: data.onTimeDeliveryRate.enoughValue },
                        { value: data.onTimeDeliveryRate.correctValue }
                      ],
                      defaultTickValueConfig: {
                        // eslint-disable-next-line no-return-assign
                        formatTextValue: e => (e >= 1e3 ? (e /= 1e3, Number.isInteger(e) ? `${e.toFixed(0)} %` : `${e.toFixed(1)} %`) : `${e.toFixed(0)} %`),
                        style: { fontSize: 10 }
                      },
                      hideMinMax: true

                    }
                  }}
                  maxValue={100}
                  pointers={[
                    {
                      value: data.onTimeDeliveryRate.enoughValue,
                      type: "arrow",
                      color: "#1252c2",
                      baseColor: "#ffffff",
                      length: 0,
                      width: 0,
                      strokeWidth: 0,
                      blobOffset: 0.5
                    },
                    {
                      value: data.onTimeDeliveryRate.correctValue,
                      type: "arrow",
                      color: "#3f89ef",
                      baseColor: "#ffffff",
                      length: 0,
                      width: 0,
                      strokeWidth: 0
                    }
                  ]}

                  pointer={{ maxFps: 60, animationDelay: 50 }}
                  startAngle={-90}
                  endAngle={90}
                  type="grafana"
                />


                <div className="d-flex justify-content-around ">
                  <div className="d-flex justify-content-around  gap-2">
                    <div className="p-50 text-center" style={{ background: '#454de8', borderRadius: 8, minWidth: 120, padding: '5px 15px' }}>
                      <div className="text-center" style={{ fontSize: 14, fontWeight: 500 }}>{numericFormatted({ value: data.onTimeDeliveryRate.enoughValue, type: 'ratio' })}% {t('EnoughGoods')}</div>
                    </div>
                    <div className="p-50 text-center" style={{ background: '#a1cce6', borderRadius: 8, minWidth: 120, padding: '5px 15px' }}>
                      <div className="text-center " style={{ fontSize: 14, fontWeight: 500 }}>{numericFormatted({ value: data.onTimeDeliveryRate.correctValue, type: 'ratio' })}% {t('OnTimeDelivery')}</div>
                    </div>
                  </div>
                </div>


              </Card>

            </div>

            <div key='5'>

              <Card className="p-1 h-100">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <div className="d-flex align-items-center gap-1">

                    <h5 className=" m-0 fw-bolder" style={{ color: '#1B2559' }}>
                      {t('Warning need handle')}
                    </h5>
                  </div>
                </div>

                <div
                  className="d-flex flex-column gap-2 space-y-5 overflow-y-auto pr-2 custom-scrollbar"
                  style={{ flex: 1, overflow: 'auto' }}
                >
                  {data.canh_bao_can_xu_ly?.map((item: any, index) => (
                    <div key={index} className="d-flex flex-column gap-75">
                      <div className="d-flex justify-content-between align-items-center">

                        <div className="d-flex gap-1 align-items-center">

                          {/* <AlertTriangle fontSize={16} color="red" /> */}
                          <TriangleAlert color="red" size={16} />
                          <span
                            className=" fw-bold "
                            style={{ color: '#1B2559' }}
                          >
                            <u className='text-primary cursor-pointer' onClick={() => {
                              if (item?.type === 'SPCMCGV') {
                                //Sản phẩm chờ mua chưa giao việc
                                window.open(renderLink(userSubject.PurchaseItem), JSON.stringify({
                                  type: 'DashboardSeller_warning'
                                }))
                              } else if (item?.type === 'POCD') {
                                //PO chưa duyệt > 1 ngày
                                window.open(renderLink(userSubject.PurchaseOrder), JSON.stringify({
                                  type: 'DashboardSeller_warning'
                                }))
                              } else if (item?.type === 'POQHTT') {
                                //PO quá hạn thanh toán
                                window.open(renderLink(userSubject.PaymentRequest), JSON.stringify({
                                  type: 'DashboardSeller_warning'
                                }))
                              } else if (item?.type === 'SPGT') {
                                //Sản phẩm giao trễ
                                window.open(renderLink(userSubject.PurchaseTrack), JSON.stringify({
                                  type: 'DashboardSeller_warning'
                                }))
                              } else if (item?.type === 'PBL') {
                                //Phiếu báo lỗi
                                window.open(renderLink(userSubject.ErrorTicket), JSON.stringify({
                                  type: 'DashboardSeller_warning'
                                }))
                              }
                            }}>
                              {item?.name}
                            </u>
                          </span>
                        </div>


                        <div
                          className="d-flex align-items-center"
                          style={{ cursor: 'pointer' }}
                        >
                          <span className="fw-bolder">{numericFormatted({ value: item?.value, decimalScale: 0 })}</span>
                        </div>
                      </div>


                    </div>
                  ))}
                </div>
              </Card>

            </div>
            {/* ----------- */}


            <div key={'6'}>
              <Card className="p-1 h-100" style={{}}>
                <div style={{ height: '100%' }}>
                  <ApexChartDonut<any>
                    chartId={'1'}
                    toolbar={false}
                    series={data.count_PO_with_Content}
                    categoryKey={settingChartPie3.categoryKey ?? ('' as any)}
                    columns={settingChartPie3.columns as any}
                    showTooltip={settingChartPie3.showTooltip}
                    // theme
                    donutSize={20}
                    title={t(settingChartPie3.title)}
                    // subtitle={settingChartPie.subtitle}
                    // colors={settingChartPie.colors ?? []}
                    showDataLabels={settingChartPie3.showDataLabels}
                    showTotal={false}
                    // Legend
                    colors={colors}
                    showLegend={settingChartPie3.showLegend}
                    legendPosition={settingChartPie3.legendPosition}
                    legendFormatter={settingChartPie3.legendFormatter}

                  />
                </div>


              </Card>
            </div>

            <div key={'7'}>
              <Card className="p-1 h-100" style={{}}>
                <div style={{ height: '100%' }}>
                  <ApexChartDonut<any>
                    chartId={'1'}
                    toolbar={false}
                    series={data.countPOwithPurchaseForm}
                    categoryKey={settingChartPie4.categoryKey ?? ('' as any)}
                    columns={settingChartPie4.columns as any}
                    showTooltip={settingChartPie4.showTooltip}
                    // theme
                    title={t(settingChartPie4.title)}
                    // subtitle={settingChartPie.subtitle}
                    // colors={settingChartPie.colors ?? []}
                    showDataLabels={settingChartPie4.showDataLabels}
                    donutSize={0}
                    showTotal={false}
                    // Legend
                    colors={colors}

                    showLegend={settingChartPie4.showLegend}
                    legendPosition={settingChartPie4.legendPosition}
                    legendFormatter={settingChartPie4.legendFormatter}


                  />
                </div>


              </Card>
            </div>


            <div key='8'>

              <Card className="p-1 h-100">
                <div className="d-flex justify-content-between">
                  <span><b>{t('Top 10 Suppliers')}</b></span>
                </div>
                <div
                  className="d-flex flex-column gap-2 space-y-5 overflow-y-auto pr-2 custom-scrollbar"
                  style={{ flex: 1, overflow: 'auto' }}
                >
                  {data.top_10_vendor.map((item: any, index) => (
                    <div key={index} className="d-flex flex-column gap-75">
                      <div className="d-flex justify-content-between gap-50">
                        <div className="d-flex align-items-baseline gap-50 ">
                          <div style={{
                            borderWidth: 1,
                            borderColor: '#cdcdcd',
                            borderStyle: 'solid'
                          }}>
                            <img src={item?.image ? `${CDN_URL_VIEW}/${item?.image}` : defaultImage} style={{ width: 45, height: 45 }} alt="" />
                          </div>
                          <span
                            className="fw-bold "
                            style={{ color: '#1B2559' }}
                          >
                            {item?.name}
                          </span>
                        </div>


                        <div
                          className="d-flex"
                          style={{ cursor: 'pointer' }}
                        >
                          <span className="fw-bold text-nowrap m-auto" style={{ color: '#636AE8FF' }}>{formatCompactNumber(item?.value, 'vi')}</span>
                        </div>
                      </div>


                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div key='9'>

              <Card className="p-1 h-100">
                <div className="d-flex justify-content-between">
                  <span><b>{t('List of items expected to arrive soon')}</b></span>
                </div>

                <div
                  className="d-flex flex-column gap-2 space-y-5 overflow-y-auto pr-2 custom-scrollbar"
                  style={{ flex: 1, overflow: 'auto' }}
                >
                  {data?.hang_sap_ve?.map((item: any, index) => (
                    <div key={index} className="d-flex flex-column gap-50">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex gap-50 align-items-center">
                          <div style={{
                            borderWidth: 1,
                            borderColor: '#cdcdcd',
                            borderStyle: 'solid'
                          }}>
                            <img src={item?.ProductImage ? `${CDN_URL_VIEW}/${item?.ProductImage}` : defaultProduct} style={{ width: 45, height: 45 }} alt="" />
                          </div>
                          <div>
                            <div
                              className=" fw-bold mb-25"
                              style={{ color: '#1B2559' }}
                            >
                              {item?.Name}
                            </div>
                            <div className="mb-0" style={{ fontSize: 12 }}>
                              {numericFormatted({ value: item?.Qty, decimalScale: typeDecimal('quantity'), suffix: item?.UnitName })}
                            </div>
                          </div>

                        </div>


                        <div
                          className="d-flex align-items-center flex-column"
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="fw-bold">{formatDate(item?.Date)}</div>
                          <div
                            style={{ color: '#379AE6FF', fontSize: 12 }}
                            onClick={() => window.open(renderLink(userSubject.PurchaseTrack), JSON.stringify({ type: 'DashboardSeller_hang_sap_ve', PO: item?.Code, PoDetailId: item?.PurchaseProductId }))}>
                            {item?.Code}
                          </div>

                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* ------ */}

          </Responsive>


        </div>


      </div>


    </div>
  )
}

export default withSize({ monitorWidth: true, refreshMode: 'throttle' })(DashboardSeller)
