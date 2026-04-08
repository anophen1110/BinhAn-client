import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { configNumber, typeDecimal } from '@src/utility/Utils'
import { GridComponent } from 'es-grid-template'
import { renderColumnsPaid } from '../columns'
import { getOption } from '@src/utility/stores/getOption'

interface IProp {
  data: any[]
}

const TabPaid = (propData: IProp) => {
  const { t } = useTranslation()

  const optionStatus = getOption({name: 'TRANG_THAI_DUYET'})

  const headerColumns = renderColumnsPaid({
    optionStatus
  })

  return (
    <Fragment>
      <div className='mt-50'>
        <GridComponent
          key={'dataCEE'}
          minHeight={400}
          dataSource={propData.data.sort((a: any, b: any) => {
            if (a.date < b.date) { return -1 }
            if (a.date > b.date) { return 1 }
            if (a.type > b.type) { return -1 }
            if (a.type < b.type) { return 1 }
            return 0
          })}
          summary={true}
          defaultValue={{}}
          toolbarItems={[]}
          columns={headerColumns ?? []}
          allowResizing
          t={t}
          format={{
            decimalSeparator: configNumber.decimalSeparatorDisplay,
            thousandSeparator: configNumber.thousandSeparatorDisplay,
            decimalScale: typeDecimal('quantity')
          }}
          editAble={false}
          showEmptyText={false}
        />
      </div>
    </Fragment>
  )
}

export default TabPaid