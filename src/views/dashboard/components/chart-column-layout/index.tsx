import { Fragment, useContext} from "react"
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  Legend,
  Category,
  Tooltip,
  DataLabel,
  ColumnSeries
} from '@syncfusion/ej2-react-charts'
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import AsyncSelect from "react-select/async"
import { DashboardContext } from "../../useContext"
import { numericFormatted } from "@src/utility/Utils"
import { checkIsNumber } from "@src/utility/Common"


const ChartColumnLayout = () => {
  const { countPurchaseValue,  paracountPurchaseValue, setParacountPurchaseValue } = useContext(DashboardContext)
  const { t } = useTranslation()

  const primaryxAxis: any = {
    valueType: 'Category',
    majorGridLines: {
      width: 0
    }
    // visible: false
  }
  const primaryyAxis: any = {
    minimum: 0,
    // maximum: 80,
    majorGridLines: {
      width: 0
    },
    labelFormat: '{value}'
  }
  // const marker: any = {
  //   // visible: true,
  //   dataLabel: {
  //     visible: true
  //     // margin: {
  //     //   // left: 5,
  //     //   // right: 5,
  //     //   // top: 5,
  //     //   bottom: 15
  //     // }
  //   }
  // }
  const _year = (new Date).getFullYear() ?? 0
  const listYear = Array.from({ length: 30 }, (value, index) => _year - index).map((a: any) => ({ value: a, label: a }))

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <div className="mb-1">
              <h4>{t(countPurchaseValue?.title)}</h4>
            </div>
            <div className="d-flex">
              <div style={{ width: '200px' }}>
                <AsyncSelect
                  value={!isNullOrUndefined(paracountPurchaseValue.year) ? listYear?.find((val: any) => val.value === paracountPurchaseValue.year) : undefined}
                  onChange={(val: any) => {
                    if (val?.value !== paracountPurchaseValue.year) {
                      if (setParacountPurchaseValue) { 
                        setParacountPurchaseValue((old:any) => ({...old, year: val?.value ?? null}))
                      }
                    }
                  }}
                  placeholder={t('Year')}
                  classNamePrefix="select"
                  className={`react-select`}
                  defaultOptions={listYear ?? []}
                  menuPortalTarget={document.body}
                  isMulti={false}
                  isDisabled={false}
                  menuPosition="fixed"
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
            <Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, Category]} />
            <SeriesCollectionDirective>
              <SeriesDirective
                dataSource={countPurchaseValue.data}
                xName='x'
                yName='y'
                type='Column'
                columnWidth={0.3}
              // marker={marker}
              >
              </SeriesDirective>
            </SeriesCollectionDirective>
          </ChartComponent>

        </div>
      </Card>


    </Fragment>
  )
}

export default ChartColumnLayout
