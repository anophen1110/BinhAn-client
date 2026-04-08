import { Fragment, useContext } from "react"
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { DashboardContext } from "../../useContext"
import { commandSettingsDefault, configNumber, findItem, numericFormatted, wrapSettingsDefault } from "@src/utility/Utils"
import { getListMonth, getListYear } from ".."
import { ColumnTable, GridComponent } from "es-grid-template"
import { getOption } from "@src/utility/stores/getOption"
import { Select } from "rc-master-ui"

const TableSupplierReviews = () => {
  const { defaultValues, topSupplierReviews, setParaSupplierReviews, paraSupplierReviews } = useContext(DashboardContext)
  const { t } = useTranslation()
  const optionEvaluationsType = getOption({ name: 'KY_DANH_GIA_NCC' }).filter(a => a?.status !== 0)
  const optionCurent = [
    {
      value: 1,
      label: t("1")
    },
    {
      value: 2,
      label: t("2")
    },
    {
      value: 3,
      label: t("3")
    },
    {
      value: 4,
      label: t("4")
    }
  ]
  const listMonth: any[] = getListMonth(defaultValues.month, t)
  const listYear: any[] = getListYear()

  const column: ColumnTable[] = [
    {
      field: 'objectCode',
      headerText: "vendorCodeDes",
      visible: true,
      width: 180,
      maxWidth: 200,
      minWidth: 180
    },
    {
      field: 'objectName',
      headerText: "vendorNameDes",
      visible: true,
      width: 400
    },
    {
      field: 'totalMark',
      headerText: "TotalMark",
      visible: true,
      textAlign: 'right',
      width: 150,
      maxWidth: 200,
      minWidth: 100,
      template: (props) => {
        return numericFormatted({ value: props.rowData.totalMark, type: 'overseaMoney' })
      }
    }
  ]
  
  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 h-100'>
          <div className='card-item__header d-flex justify-content-between'>
            <h4>{t(topSupplierReviews?.title)}</h4>
            <div>
              <Select
                options={optionEvaluationsType}
                placeholder={t("Kỳ đánh giá")}
                value={findItem(optionEvaluationsType, 'value', paraSupplierReviews?.evaluationsType)}
                style={{ width: 150, marginLeft: 0 }}
                onChange={(e: any) => {    
                  setParaSupplierReviews((o: any) => ({
                    ...o,
                    evaluationsType: e
                  }))
                }}
              />
              {paraSupplierReviews?.evaluationsType === 1 && <Select
                options={listMonth}
                placeholder={t("Month")}
                style={{ width: 150, marginLeft: 10 }}
                value={findItem(listMonth, 'value', paraSupplierReviews?.month)}
                onChange={(e: any) => {
                  setParaSupplierReviews((o: any) => ({ ...o, month: e }))
                }}
              />}
              {paraSupplierReviews?.evaluationsType === 2 && <Select
                options={optionCurent}
                placeholder={t("T_Quarter")}
                style={{ width: 150, marginLeft: 10 }}
                value={findItem(optionCurent, 'value', paraSupplierReviews?.quarterly)}
                onChange={(e: any) => {
                  setParaSupplierReviews((o: any) => ({ ...o, quarterly: e }))
                }}
              />}
              {paraSupplierReviews?.evaluationsType !== 4 && <Select
                options={listYear}
                placeholder={t("Year")}
                style={{ width: 150, marginLeft: 10 }}
                value={findItem(listYear, 'value', paraSupplierReviews?.year)}
                onChange={(e: any) => {
                  setParaSupplierReviews((o: any) => ({ ...o, year: e }))
                }}
              />}
            </div>
          </div>
          <GridComponent
            height={350}
            key={'dataCEE'}
            dataSource={topSupplierReviews.data ?? []}
            showToolbar={false}
            editAble={false}
            columns={column}
            commandSettings={commandSettingsDefault}
            wrapSettings={wrapSettingsDefault}
            t={t}
            format={{
              decimalSeparator: configNumber.decimalSeparatorDisplay,
              thousandSeparator: configNumber.thousandSeparatorDisplay
            }}
          />
        </div>
      </Card>
    </Fragment >
  )
}

export default TableSupplierReviews
