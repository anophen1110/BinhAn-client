import { Fragment, useContext } from "react"
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { DashboardContext } from "../../useContext"
import { numericFormatted } from "@src/utility/Utils"
import { ICommandSettings, IWrapSettings } from "be-table-template"
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import { DateRangePickerComponent } from "@syncfusion/ej2-react-calendars"
import themeConfig from "@src/configs/themeConfig"
import { isNullOrUndefined } from "react-table-edit"
import { ColumnTable, GridComponent } from "es-grid-template"

const TableVendor = () => {
  const { topVendor, setParaTopVendor, paraTopVendor } = useContext(DashboardContext)

  const { t } = useTranslation()

  const ProgressTemplate = (data: any) => {
    return (
      <Fragment>
        <div className="position-relative" style={{
          border: '1px solid #0dcaf0',
          borderRadius: '10px'
        }}>
          &nbsp;
          <span style={{
            backgroundColor: '#98eeff',
            position: 'absolute',
            width: `${data}%`,
            maxWidth: '100%',
            height: '100%',
            borderRadius: '10px',
            left: 0,
            zIndex: 0
          }}></span>
          <span style={{
            position: 'absolute',
            left: 0,
            zIndex: 0,
            width: '100%',
            textAlign: 'center'
          }}>{numericFormatted({ value: data, type: 'ratio' })}%</span>
        </div>
      </Fragment>
    )
  }


  const column: ColumnTable[] = [
    {
      field: 'vendorCode',
      headerText: "vendorCodeDes",
      visible: true,
      width: 150,
      maxWidth: 250
    },
    {
      field: 'vendorName',
      headerText: "vendorNameDes",
      visible: true,
      width: 250,
      maxWidth: 600
    },
    {
      field: 'poNumber',
      headerText: "ponumber",
      visible: true,
      width: 200
    },
    {
      field: 'soNumber',
      headerText: "SoNumber",
      visible: true,
      width: 200
    }
  ]

  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <h4>{t(topVendor?.title)}</h4>
            <div>
              <div style={{ width: '250px' }}>
                <DateRangePickerComponent
                  id="daterangepicker"
                  placeholder={t('Select date')}
                  format= {themeConfig.system.dateFormat}
                  startDate={!isNullOrUndefined(paraTopVendor) && paraTopVendor?.length > 0 ? paraTopVendor[0] : undefined}
                  endDate={!isNullOrUndefined(paraTopVendor) && paraTopVendor?.length > 0 ? paraTopVendor[1] : undefined}
                  onChange={(val: any) => {
                    if (!isNullOrUndefined(val.target?.value)) {
                      setParaTopVendor(val.target?.value)
                    } else {
                      setParaTopVendor([])
                    }
                  }}
                />
              </div>
            </div>
          </div>
          <GridComponent
            height={350}
            key={'dataCEE'}
            dataSource={topVendor.data ?? []}
            showToolbar={false}
            columns={column}
            editAble={false}
            commandSettings={commandSettings}
            wrapSettings={wrapSettings}
            t={t}
            format={{
              decimalSeparator: config.decimalSeparatorDisplay,
              thousandSeparator: config.thousandSeparatorDisplay
            }}
          />
        </div>
      </Card>
    </Fragment>
  )
}

export default TableVendor
