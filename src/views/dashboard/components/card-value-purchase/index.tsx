import { Fragment, useContext, useMemo } from "react"
import { Card } from "reactstrap"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import AsyncSelect from "react-select/async"
import * as Icon from 'becoxy-icons'
import { DashboardContext, IContext } from "../../useContext"
import { numericFormatted } from "@src/utility/Utils"
import { getListMonth, getListYear } from ".."

const CardValuePurchase = () => {
  const { valuePurchase, paravaluePurchase, setParavaluePurchase } = useContext<IContext>(DashboardContext)
  const { t } = useTranslation()
  const listMonth = useMemo(
    () => getListMonth(paravaluePurchase.year, t),
    [paravaluePurchase.year, t]
  )

  const listYear = useMemo(
    () => getListYear(),
    []
  )

  return (
    <Fragment>
      <Card className='template'>
        <div className='card-container p-1 d-flex flex-column justify-content-between h-100'>
          <div className='card-item__header'>
            <div className="d-flex">
              <div style={{ width: '200px' }}>
                <AsyncSelect
                  value={!isNullOrUndefined(paravaluePurchase.month) ? listMonth?.find((val: any) => val.value === paravaluePurchase.month) : undefined}
                  onChange={(val: any) => {
                    if (val?.value !== paravaluePurchase.month) {
                      if (setParavaluePurchase) { 
                        setParavaluePurchase((old:any) => ({...old, month: val?.value ?? null}))
                      }
                    }
                  }}
                  placeholder={t('Month')}
                  classNamePrefix="select"
                  className={`react-select`}
                  menuPortalTarget={document.body}
                  defaultOptions={listMonth ?? []}
                  isMulti={false}
                  isDisabled={false}
                  menuPosition="fixed"
                />
              </div>
              <div style={{ width: '200px' }} className="ms-1">
                <AsyncSelect
                  value={!isNullOrUndefined(paravaluePurchase.year) ? listYear?.find((val: any) => val.value === paravaluePurchase.year) : undefined}
                  onChange={(val: any) => {
                    if (val?.value !== paravaluePurchase.year) {
                      setParavaluePurchase((old:any) => ({
                        ...old,
                        year: val?.value ?? null,
                        month: null // reset month
                      }))
                    }
                  }}

                  placeholder={t('Year')}
                  classNamePrefix="select"
                  className={`react-select`}
                  menuPortalTarget={document.body}
                  defaultOptions={listYear ?? []}
                  isMulti={false}
                  isDisabled={false}
                  menuPosition="fixed"
                />
              </div>
            </div>
            <div className="mt-1">
              <h4 className="mb-1">{valuePurchase?.title}</h4>
              <h5 className="mb-1">{valuePurchase.data?.difference < 0 ? <Icon.SolidDown color="red" fontSize={24} strokeWidth='3px' className="me-1" /> : <Icon.SolidUp color="green" fontSize={24} strokeWidth='3px' className="me-1" />}{numericFormatted({value: valuePurchase.data?.difference, type: 'overseaMoney'})}%</h5>
              <h5><Icon.ShoppingCart color="#ff9f43" fontSize={24} strokeWidth='3px' className="me-1" />{numericFormatted({value: valuePurchase.data?.value, type: 'overseaMoney'})}</h5>
            </div>
          </div>
        </div>
      </Card>
    </Fragment>
  )
}

export default CardValuePurchase
