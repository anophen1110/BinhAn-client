import { Fragment, useContext } from "react"
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  Legend,
  Category,
  Tooltip,
  DataLabel,
  BarSeries,
  AxisModel
} from '@syncfusion/ej2-react-charts'
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { DashboardContext } from "../../useContext"
import { numericFormatted } from "@src/utility/Utils"
import themeConfig from "@src/configs/themeConfig"
import { checkIsNumber } from "@src/utility/Common"

const ChartBarLayout = () => {
  const { topVendorReturn,  paratopVendorReturn, setParatopVendorReturn } = useContext(DashboardContext)
  const { t } = useTranslation()
  const primaryxAxis: any = {
    valueType: 'Category'
  }
  const primaryyAxis: AxisModel = {
    labelFormat: `{value}`,
    valueType: 'Double',
    majorGridLines: {
      width: 0
    }
  }
  
  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <h4>{t(topVendorReturn?.title)}</h4>
            <div className="d-flex">
              <div style={{ width: '250px' }}>
                <DateRangePickerComponent
                  id="daterangepicker"
                  placeholder={t('Select date')}
                  format= {themeConfig.system.dateFormat}
                  startDate={!isNullOrUndefined(paratopVendorReturn.date) && paratopVendorReturn.date?.length > 0 ? paratopVendorReturn.date[0] : undefined}
                  endDate={!isNullOrUndefined(paratopVendorReturn.date) && paratopVendorReturn.date?.length > 0 ? paratopVendorReturn.date[1] : undefined}
                  onChange={(val: any) => {
                    if (!isNullOrUndefined(val.target?.value)) {                      
                      setParatopVendorReturn((old:any) => ({...old, date: val.target?.value}))
                    } else {
                      setParatopVendorReturn((old:any) => ({...old, date: []}))
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <ChartComponent
            tooltip={{ enable: true }}
            chartArea={{ border: { width: 0 } }}
            style={{ height: "100%", width: "100%" }}
            primaryXAxis={primaryxAxis}
            primaryYAxis={primaryyAxis}
            tooltipRender={(a:any) => {
              if (a.data.pointY !== -0) {
                a.text = `<b>${a.data.pointX}: ${numericFormatted({value: a.data.pointY, decimalScale: 0})}</b>`
              }
            }
            }
            axisLabelRender={(a:any) => {              
              if (a.value !== -0) {
                a.text = checkIsNumber(a.text) ? numericFormatted({value: a.value, decimalScale: 0}) : a.text
              }
            }
            }
          >
            <Inject services={[BarSeries, Legend, Tooltip, DataLabel, Category]} />
            <SeriesCollectionDirective>
              <SeriesDirective
                dataSource={topVendorReturn.data}
                xName='x'
                yName='y'
                type='Bar'
                marker={{
                  dataLabel: {
                    visible: true,
                    position: 'Middle',
                    font: { fontWeight: '600', color: '#000' },
                    name: 'text'
                  }
                }}
              >
              </SeriesDirective>
            </SeriesCollectionDirective>
          </ChartComponent>


        </div>
      </Card>


    </Fragment>
  )
}

export default ChartBarLayout
