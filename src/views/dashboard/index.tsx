import React, { useEffect, useState } from 'react'

import { useTranslation } from "react-i18next"
import { Helmet } from "react-helmet"
import { getFirstDayOfMonth } from '@src/utility/hooks/getFirstDayOfMonth'
import { getLastDayOfMonth } from '@src/utility/hooks/getLastDayOfMonth'
import { useDashboard } from './hook'
import { DashboardContext } from './useContext'
import CardValuePurchase from './components/card-value-purchase'
import CardCount from './components/card-count'
import TablePOMaxPayment from './components/table-po-max-payment'
import ChartColumnLayout from './components/chart-column-layout'
import ChartPieLayoutPOByType from './components/chart-pie-layout-po-by-type'
import ChartPieLayoutContractByType from './components/chart-pie-layout-contract-by-type'
import CardMulti from './components/card-multi'
import { convertToLocalDate, getCurrentOrganizationId, numericFormatted } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { Responsive } from "react-grid-layout"
import { Card } from 'reactstrap'
import { withSize } from 'react-sizeme'
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'
import { isNullOrUndefined } from 'react-table-edit'
import TableVendor from './components/table-vendor'
import TableSupplierReviews from './components/supplier-reviews'
import { ILayout_out, renderLayout } from './func'

const title = 'Manager Purchase'

const Dashboard = (props: any) => {
  const { width } = props.size
  const ability = useAbility(AbilityContext)
  const { t } = useTranslation()
  const {
    dashboardOverviewApi
  } = useDashboard()

  const defaultValues = {
    startDate: getFirstDayOfMonth(),
    endDate: getLastDayOfMonth(),
    currencyCode: 'VND',
    year: (new Date).getFullYear(),
    month: (new Date).getMonth() + 1,
    quarterly: Math.floor(((new Date).getMonth() + 1) / 3) + 1,
    evaluationsType: 1
  }

  const [isFirst, setIsFirst] = useState(true)

  const [paraOverView, setParaOverView] = useState({
    startDate: defaultValues.startDate,
    endDate: defaultValues.endDate
  })
  const [paraTopPayment, setParaTopPayment] = useState({
    currency: defaultValues.currencyCode,
    month: defaultValues.month,
    year: defaultValues.year
  })
  const [paracountPurchaseByType, setParacountPurchaseByType] = useState([
    defaultValues.startDate,
    defaultValues.endDate
  ])
  const [paracountContractByType, setParacountContractByType] = useState([
    defaultValues.startDate,
    defaultValues.endDate
  ])
  const [paraTopVendor, setParaTopVendor] = useState([
    defaultValues.startDate,
    defaultValues.endDate
  ])
  const [paraSupplierReviews, setParaSupplierReviews] = useState({
    month: defaultValues.month,
    year: defaultValues.year,
    quarterly: defaultValues.quarterly,
    evaluationsType: defaultValues.evaluationsType
  })
  const [paratopVendorReturn, setParatopVendorReturn] = useState({
    date: [defaultValues.startDate, defaultValues.endDate],
    currency: defaultValues.currencyCode
  })
  const [paratopProductQty, setParatopProductQty] = useState([
    defaultValues.startDate,
    defaultValues.endDate
  ])
  const [paracountPurchaseValue, setParacountPurchaseValue] = useState({
    currency: defaultValues.currencyCode,
    year: defaultValues.year
  })
  const [paravaluePurchase, setParavaluePurchase] = useState({
    currency: defaultValues.currencyCode,
    month: defaultValues.month,
    year: defaultValues.year
  })
  const [countVendorData, setCountVendorData] = useState({
    sizeX: 4,
    sizeY: 4,
    minSizeX: 4,
    minSizeY: 3,
    row: 0,
    col: 0,
    type: 'CardCount',
    style: {
      // backgroundColor: 'rgb(112, 100, 245)',
      // color: '#fff'
    },
    data: [
      {
        name: 'total',
        title: 'Nhà cung cấp',
        value: 0
      },
      {
        name: 'personal',
        title: 'Cá nhân',
        value: 0,
        styleValue: {
          color: 'rgb(40, 199, 111)'
        }
      },
      {
        name: 'enterprise',
        title: 'Doanh nghiệp',
        value: 0,
        styleValue: {
          color: '#ffc107'
        }
      }
    ]
  })
  const [countWatingPurchase, setCountWatingPurchaseData] = useState<any>({
    sizeX: 4,
    sizeY: 4,
    minSizeX: 4,
    minSizeY: 4,
    row: 0,
    col: 4,
    type: 'CardCount',
    style: {
      // backgroundColor: 'rgb(130, 134, 139)',
      // color: '#fff'
    },
    data: [
      {
        name: 'total',
        title: 'Sản phẩm chờ mua',
        value: 0
      },
      {
        name: 'hurry',
        title: t('Urgent'),
        value: 0,
        styleValue: {
          color: 'rgb(40, 199, 111)'
        }
      },
      {
        name: 'normal',
        title: t('Normal'),
        value: 0,
        styleValue: {
          color: '#ffc107'
        }
      }
    ]
  })

  // const [valuePurchase, setValuePurchase] = useState<any>({
  const [valuePurchase, setValuePurchase] = useState<any>({
    sizeX: 4,
    sizeY: 4,
    minSizeX: 4,
    minSizeY: 4,
    row: 0,
    col: 8,
    type: 'CardValuePurchase',
    title: t('PurchaseGoodValue'),
    style: {
      // backgroundColor: 'rgb(130, 134, 139)',
      // color: '#fff'
    },
    data: {
      difference: 0,
      value: 0
    }
  })


  useEffect(() => {
    // Nhà cung cấp
    // countVendorApi({}).unwrap()
    //   .then((rs: any) => {
    //     if (rs) {
    //       setTimeout(() => {
    //         setCountVendorData((old: any) => ({
    //           ...old,
    //           data: rs?.map((a: any, i: number) => {
    //             if (i === 0) {
    //               return { ...old.data[i], name: 'total', title: t(a.name), value: a.quantity }
    //             } else {
    //               return { ...old.data[i], name: a.name, title: t(a.name), value: a.quantity }
    //             }
    //           })
    //         }))
    //       }, 100)
    //     }
    //   })
    //chờ mua
    // countPurchaseWatingApi({}).unwrap()
    //   .then((rs: any) => {
    //     if (rs) {
    //       setTimeout(() => {
    //         setCountWatingPurchaseData((old: any) => ({
    //           ...old,
    //           data: rs?.map((a: any, i: number) => {
    //             if (i === 0) {
    //               return { ...old.data[i], name: 'total', title: t(a.name), value: a.quantity }
    //             } else {
    //               return { ...old.data[i], name: a.name, title: t(a.name), value: a.quantity }
    //             }
    //           })
    //         }))
    //       }, 100)
    //     }
    //   })
  }, [])
  let timeout: any
  const getData = (type: string, para: any) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      dashboardOverviewApi({
        Type: type,
        EndDate: convertToLocalDate(para?.endDate),
        StartDate: convertToLocalDate(para?.startDate),
        Month: para?.month,
        Year: para?.year,
        Quarter: para?.quarterly,
        EvaluationsType: para?.evaluationsType,
        OrganizationId: getCurrentOrganizationId()
      }).unwrap()
        .then((rs: any) => {
          if ((type === '' || type === 'vendor-count') && !isNullOrUndefined(rs?.dataVendorCount)) {
            const data: any[] = rs?.dataVendorCount
            setCountVendorData((old: any) => ({
              ...old,
              data: data?.map((a: any, i: number) => {
                if (i === 0) {
                  return { ...old.data[i], name: 'total', title: t(a.name), value: a.quantity }
                } else {
                  return { ...old.data[i], name: a.name, title: t(a.name), value: a.quantity }
                }
              })
            }))
          }
          if ((type === '' || type === 'count-waiting-purchase') && !isNullOrUndefined(rs?.dataCountWaitingPurchase)) {
            const data: any[] = rs?.dataCountWaitingPurchase
            setCountWatingPurchaseData((old: any) => ({
              ...old,
              data: data?.map((a: any, i: number) => {
                if (i === 0) {
                  return { ...old.data[i], name: 'total', title: t(a.name), value: a.quantity }
                } else {
                  return { ...old.data[i], name: a.name, title: t(a.name), value: a.quantity }
                }
              })
            }))
          }
          if ((type === '' || type === 'purchase-purchasevalue') && !isNullOrUndefined(rs?.dataPurchaseValueYear)) {
            const data: any[] = rs?.dataPurchaseValueYear
            setValuePurchase((old: any) => ({ ...old, data: { difference: data[0].percentageDifference, value: data[0].value } }))
            setCountPurchaseValue((old: any) => ({ ...old, data: data?.map((a: any) => ({ x: a.label, y: a.value })) }))
          }
          if ((type === '' || type === 'purchase-value-month') && !isNullOrUndefined(rs?.dataPurchaseValueMonth)) {
            const data: any[] = rs?.dataPurchaseValueMonth
            setValuePurchase((old: any) => ({ ...old, data: { difference: data[0].percentageDifference, value: data[0].value } }))
          }
          if ((type === '' || type === 'overview-summary') && !isNullOrUndefined(rs?.dataOverviewSummary)) {
            const data: any[] = JSON.parse(rs?.dataOverviewSummary?.[0]?.name ?? '[]')
            const ov = data?.find(a => a?.quantity === -1)
            setCountOverview((old: any) => ({
              ...old,
              title: t(ov?.title),
              title2: t(ov?.border),
              data: data?.filter(a => a?.quantity !== -1).map((a: any, i: number) => ({
                ...countOverview.data[i],
                title: t(a?.title),
                value: numericFormatted({
                  value: a.quantity,
                  type: a?.typeDecimal ?? 'quantity'
                }),
                type: i,
                style: {
                  ...countOverview.data[i].style,
                  border: a.border,
                  borderLeft: a.borderLeft
                }
              }))
            }))
          }
          if ((type === '' || type === 'purchaseOrder-ten-day') && !isNullOrUndefined(rs?.datapurchaseOrdertenday)) {
            const data: any[] = rs?.datapurchaseOrdertenday
            setTopPayment((old: any) => ({ ...old, data }))
          }
          if ((type === '' || type === 'po-count-by-type') && !isNullOrUndefined(rs?.dataPoCountByType)) {
            const data: any[] = rs?.dataPoCountByType
            setcountPurchaseByType((old: any) => ({
              ...old,
              data: data?.filter((a: any) => a.value > 0)?.map((a: any) => ({
                x: a.label,
                y: a.value,
                text: `${a.label}: ${numericFormatted({ value: a.value, type: 'ratio' })} %`
              }))
            }))
          }
          if ((type === '' || type === 'po-purchaseForm-by-type') && !isNullOrUndefined(rs?.dataPoPurchaseForm)) {
            const data: any[] = rs?.dataPoPurchaseForm
            setCountContractByType((old: any) => ({
              ...old,
              data: data?.filter((a: any) => a.value > 0)?.map((a: any) => ({
                x: a.label,
                y: a.value,
                text: `${a.label}: ${numericFormatted({ value: a.value, type: 'quantity' })}`
              }))
            }))
          }
          if ((type === '' || type === 'top-vendor-by-return') && !isNullOrUndefined(rs?.dataTopVendorByReturn)) {
            const data: any[] = rs?.dataTopVendorByReturn
            setTopVendorReturn((old: any) => ({
              ...old,
              data: data?.map((a: any) => ({ x: a.code, y: a.value, text: `${a.name}: ${numericFormatted({ value: a.value, type: 'quantity' })}` }))
            }))
          }
          if ((type === '' || type === 'vendor-ten-day') && !isNullOrUndefined(rs?.datavendortenday)) {
            const data: any[] = rs?.datavendortenday
            setTopVendor((old: any) => ({ ...old, data }))
          }
          if ((type === '' || type === 'supplier-reviews') && !isNullOrUndefined(rs?.datasupplierreviews)) {
            const data: any[] = rs?.datasupplierreviews
            setTopSupplierReviews((old: any) => ({ ...old, data }))
          }

          setIsFirst(false)
        })
    }, 200)
  }
  // số lượng đơn mua theo loại
  const listColor: any[] = ['#ffba65', '#f13661', '#00226C', '#72e3ef', '#0D98FF', '#9CD9FF', '#a5a061', '#f92e2e', '#e953b4']
  const [countPurchaseByType, setcountPurchaseByType] = useState<any>({
    sizeX: 7,
    sizeY: 8,
    minSizeX: 7,
    minSizeY: 8,
    row: 12,
    col: 0,
    type: 'ChartPieLayout',
    innerRadius: '30%',
    title: 'Structure of purchase order quantities by order type',
    palettes: listColor,
    data: []
  })

  // Tổng quan
  const [countOverview, setCountOverview] = useState<any>({
    sizeX: 12,
    sizeY: 4,
    minSizeX: 12,
    minSizeY: 4,
    row: 0,
    col: 12,
    type: 'CardMulti',
    title: '',
    title2: '',
    style: {
      // backgroundColor: 'rgb(40, 199, 111)',
      // color: '#fff'
    },
    data: [
      {
        title: '',
        value: 0,
        type: 0,
        style: {
          border: '1px solid #babfc7',
          borderLeft: '10px solid #00cfe8'
        }
      },
      {
        title: '',
        value: 0,
        type: 1,
        style: {
          border: '1px solid #babfc7',
          borderLeft: '10px solid #eb4619'
        }
      },
      {
        title: '',
        value: 0,
        type: 2,
        style: {
          border: '1px solid #babfc7',
          borderLeft: '10px solid #28c76f'
        }
      },
      {
        title: '',
        value: 0,
        type: 3,
        style: {
          border: '1px solid #babfc7',
          borderLeft: '10px solid #ff9f43'
        }
      }
    ]
  })


  //Đơn đặt hàng dự kiến
  const [topPayment, setTopPayment] = useState<any>({
    sizeX: 24,
    sizeY: 8,
    minSizeX: 24,
    minSizeY: 8,
    row: 4,
    col: 0,
    type: 'TablePOMaxPayment',
    title: 'Expected order',
    data: []
  })
  //Top 10 NCC có giá trị trả hàng lơn hất
  const [topVendor, setTopVendor] = useState<any>({
    sizeX: 24,
    sizeY: 8,
    minSizeX: 24,
    minSizeY: 8,
    row: 4,
    col: 0,
    type: 'TableVendor',
    title: 'Top 10 Suppliers with the Highest Return Value',
    data: []
  })

  //Đánh giá NCC
  const [topSupplierReviews, setTopSupplierReviews] = useState<any>({
    sizeX: 24,
    sizeY: 8,
    minSizeX: 24,
    minSizeY: 8,
    row: 4,
    col: 0,
    type: 'TableSupplierReviews',
    title: 'Supplier evaluation',
    data: []
  })
  //Top sản phẩm có số lượng mua lớn nhất
  // const [topProductQty, setTopProductQty] = useState<any>({
  //   sizeX: 17,
  //   sizeY: 8,
  //   minSizeX: 17,
  //   minSizeY: 8,
  //   row: 12,
  //   col: 10,
  //   type: 'ChartTreeMapLayout',
  //   title: t('Top 10 sản phẩm mua nhiều nhất'),
  //   data: []
  // })

  //Top Return NCC
  const [topVendorReturn, setTopVendorReturn] = useState<any>({
    sizeX: 14,
    sizeY: 7,
    minSizeX: 14,
    minSizeY: 7,
    row: 20,
    col: 0,
    type: 'ChartBarLayout',
    // unit: 'M',
    title: 'Top 10 Suppliers with the Highest Return Value',
    data: []
  })

  // Cơ cấu đơn hàng theo hình thức mua

  const listColor2: any[] = ['#0D98FF', '#9CD9FF', '#0450C2', '#6166a5', '#a5a061', '#f92e2e', '#e953b4', '#00226C', '#0073DC']
  const [countContractByType, setCountContractByType] = useState<any>({
    sizeX: 10,
    sizeY: 7,
    minSizeX: 10,
    minSizeY: 7,
    row: 20,
    col: 14,
    type: 'ChartPieLayout',
    accumulationLegend: true,
    title: 'Order structure by purchase method',
    palettes: listColor2,
    data: []
  })
  //giá trị mua hàng
  const [countPurchaseValue, setCountPurchaseValue] = useState<any>({
    sizeX: 24,
    sizeY: 8,
    minSizeX: 24,
    minSizeY: 8,
    row: 27,
    col: 0,
    type: 'ChartColumnLayout',
    title: 'Analyzing the value of purchases over time.',
    data: []
  })

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    if (isFirst === false) {
      getData('overview-summary', paraOverView)
    }
  }, [paraOverView])

  useEffect(() => {
    if (isFirst === false) {
      getData('purchaseOrder-ten-day', paraTopPayment)
    }
  }, [paraTopPayment])

  useEffect(() => {
    if (isFirst === false) {
      getData('purchase-purchasevalue', paracountPurchaseValue)
    }
  }, [paracountPurchaseValue])

  useEffect(() => {
    if (isFirst === false) {
      getData('po-count-by-type', {
        startDate: paracountContractByType?.[0],
        endDate: paracountContractByType?.[1]
      })
    }
  }, [paracountContractByType])

  useEffect(() => {
    if (isFirst === false) {
      getData('supplier-reviews', paraSupplierReviews)
    }
  }, [paraSupplierReviews])

  useEffect(() => {
    if (isFirst === false) {
      getData('vendor-ten-day', {
        startDate: paraTopVendor?.[0],
        endDate: paraTopVendor?.[1]
      })
    }
  }, [paraTopVendor])
  useEffect(() => {
    if (isFirst === false) {
      getData('po-count-by-type', {
        startDate: paracountPurchaseByType?.[0],
        endDate: paracountPurchaseByType?.[1]
      })
    }
  }, [paracountPurchaseByType])

  useEffect(() => {
    if (isFirst === false) {
      getData('purchase-value-month', paravaluePurchase)
    }
  }, [paravaluePurchase])

  useEffect(() => {
    if (isFirst === false) {
      getData('top-vendor-by-return', paratopVendorReturn)
    }
  }, [paratopVendorReturn])

  const col = 12
  
  const layout1: ILayout_out[] = renderLayout([
    { w: 2, h: 4 },
    { w: 2, h: 4 },
    { w: 2, h: 4 },
    { w: 6, h: 4 },
    { w: 12, h: 8 },
    { w: 6, h: 8 },
    { w: 6, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 }
  ])
  const layout2: ILayout_out[] = renderLayout([
    { w: 4, h: 4 },
    { w: 4, h: 4 },
    { w: 4, h: 4 },
    { w: 12, h: 4 },
    { w: 12, h: 8 },
    { w: 6, h: 8 },
    { w: 6, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 }
  ])
  const layout3: ILayout_out[] = renderLayout([
    { w: 2, h: 5 },
    { w: 2, h: 5 },
    { w: 2, h: 5 },
    { w: 6, h: 5 },
    { w: 12, h: 8 },
    { w: 6, h: 8 },
    { w: 6, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 },
    { w: 12, h: 8 }
  ])

  const layouts = {
    lg: layout1,
    md: layout2,
    sm: layout2,
    xs: layout2,
    xxs: layout3
  }

  useEffect(() => {
    getData('', defaultValues)
  }, [])

  return (
    <>
      {ability.can(userAction.OPEN, userSubject.Dashboard) && <DashboardContext.Provider
        value={{
          defaultValues,
          countOverview,
          countPurchaseByType,
          countContractByType,
          topVendorReturn,
          // topProductQty,
          countPurchaseValue,
          valuePurchase,
          topPayment,
          paraOverView,
          setParaOverView,
          paraTopPayment,
          setParaTopPayment,
          paracountPurchaseByType,
          setParacountPurchaseByType,
          paracountContractByType,
          setParacountContractByType,
          paratopVendorReturn,
          setParatopVendorReturn,
          paratopProductQty,
          setParatopProductQty,
          paracountPurchaseValue,
          setParacountPurchaseValue,
          paravaluePurchase,
          setParavaluePurchase,
          topVendor,
          setParaTopVendor,
          paraTopVendor,
          topSupplierReviews,
          setParaSupplierReviews,
          paraSupplierReviews
        }}
      >
        <div id='dashboard'>
          <Helmet>
            <title>{t(title)}</title>
          </Helmet>
          <Scrollbars
            autoHide
            autoHeight
            autoHeightMax={windowSize.innerHeight - 130}
            autoHeightMin={windowSize.innerHeight - 130}
          >
            <div style={{ marginRight: '10px' }}>

              <Responsive
                className="layout grid-layout"
                width={width}
                layouts={layouts}
                isDraggable={false}
                isResizable={true}
                rowHeight={50}
                compactType={"vertical"}
                isBounded={true}
                breakpoints={{ lg: 1200, md: 992, sm: 768, xs: 640, xxs: 0 }}
                cols={{ lg: col, md: col, sm: col, xs: col, xxs: col }}
              >
                <div key={'1'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* đếm nhà cung cấp */}
                      <CardCount data={countVendorData} />
                    </div>
                  </Card>
                </div>
                <div key={'2'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* sản phẩm chờ mua */}
                      <CardCount data={countWatingPurchase} />
                    </div>
                  </Card>
                </div>

                <div key={'3'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* giá trị mua hàng */}
                      <CardValuePurchase />
                    </div>
                  </Card>
                </div>
                <div key={'4'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* Tổng quan */}
                      <CardMulti />
                    </div>
                  </Card>
                </div>


                <div key={'5'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* Đơn đặt hàng dự kiến */}
                      <TablePOMaxPayment />
                    </div>
                  </Card>
                </div>


                <div key={'6'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* Loại đơn mua */}
                      <ChartPieLayoutPOByType />
                    </div>
                  </Card>
                </div>
                <div key={'7'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* loại hợp đồng */}
                      <ChartPieLayoutContractByType />
                    </div>
                  </Card>
                </div>
                <div key={'8'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* top trả hàng */}
                      <TableVendor />
                    </div>
                  </Card>
                </div>
                <div key={'9'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* top trả hàng */}
                      <TableSupplierReviews />
                    </div>
                  </Card>
                </div>
                <div key={'10'}>
                  <Card className={'h-100'}>
                    <div className={'h-100'}>
                      {/* giá trị mua hàng */}
                      <ChartColumnLayout />
                    </div>
                  </Card>
                </div>
              </Responsive>
            </div>
          </Scrollbars>
        </div>
      </DashboardContext.Provider>}

      {ability.cannot(userAction.OPEN, userSubject.Dashboard) && (
        <NotPermission />
      )}
    </>
  )
}

export default withSize({ monitorWidth: true, refreshMode: 'throttle' })(Dashboard)