import { Fragment, useContext } from "react"
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { DashboardContext } from "../../useContext"
import { headerTemplate } from '@src/utility/Common'
import { numericFormatted, renderLink } from "@src/utility/Utils"
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from "be-table-template"
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import { userSubject } from "@src/configs/acl/ability"

const TablePOMaxPayment = () => {
  const { topPayment } = useContext(DashboardContext)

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


  const column: IBeColumnTable[] = [
    {
      field: 'code',
      headerText: "ponumber",
      template: (props) => <u className='text-primary cursor-pointer' onClick={() => window.open(renderLink(userSubject.PurchaseOrder), props.rowData.poid)}>
        {props.value}
      </u>,
      visible: true,
      width: 150,
      maxWidth: 150,
      minWidth: 100,
      headerTemplate
    },
    {
      field: 'productCode',
      headerText: "productCode",
      visible: true,
      width: 200,
      minWidth: 180,
      headerTemplate
    },
    {
      field: 'productName',
      headerText: "productName",
      visible: true,
      width: 300,
      headerTemplate
    },
    {
      field: 'purchaseEmployeeName',
      headerText: "OrderEmployee",
      visible: true,
      width: 150,
      headerTemplate
    },
    {
      field: 'purchaseType',
      headerText: "orderType",
      visible: true,
      width: 150,
      headerTemplate
    },
    {
      field: 'expectedDate',
      headerText: "DeliveryDate",
      type: "date",
      visible: true,
      width: 150,
      maxWidth: 350,
      minWidth: 100,
      headerTemplate,
      editType: 'date'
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
            <div className="mb-1">
              <h4>{t(topPayment?.title)}</h4>
            </div>
          </div>
          <BeEditTable
            height={350}
            key={'dataCEE'}
            dataSource={topPayment.data ?? []}
            showBottomToolbar={false}
            showTopToolbar={false}
            addDisable
            editDisable
            columns={column}
            gridLines={'Both'}
            commandSettings={commandSettings}
            allowTextWrap={true}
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

export default TablePOMaxPayment
