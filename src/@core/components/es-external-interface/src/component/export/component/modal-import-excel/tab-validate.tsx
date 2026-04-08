import React, { useEffect, useState } from 'react'
import { Badge } from 'reactstrap'
import { IFPropsDetail_ImportInvalid } from '../type'
import { GridComponent } from 'es-grid-template'
import { localeLanguage } from '../utils'

const TabValidateImportExcel = (props: Partial<IFPropsDetail_ImportInvalid>) => {
  const {
    dataInvalid,
    dataValid,
    dataValidate,
    windowSize,
    formatNumber,
    pageSizeDefault,
    headerValidateExcelColumns,
    callback
  } = props
  const [resultView, setResultView] = useState(0)
  const t = (d: string) => {
    return d
  }
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState<number>(pageSizeDefault ?? 0)

  useEffect(() => {
    if (callback) {
      callback({ headerValidateExcelColumns, resultView, dataValidate, dataValid, dataInvalid })
    }
  }, [headerValidateExcelColumns, resultView, dataValidate, dataValid, dataInvalid])

  return (
    <div className='box form-box__border w-100'>
      <h5 className='m-0 form-box__border--title'>{t('Validate data')}</h5>
      <GridComponent
        format={{
          dateFormat: "MM/dd/yyyy",
          datetimeFormat: "MM/dd/yyyy",
          decimalSeparator: formatNumber?.decimalSeparator,
          thousandSeparator: formatNumber?.thousandSeparator
        }}
        key='ValidateExcel'
        height={windowSize.innerHeight - 500}
        toolbarItems={[
          {
            template: <div style={{ fontFamily: 'Montserrat,Helvetica,Arial,serif' }}>
              <Badge className='text-capitalize mx-50' style={{ fontSize: '11px' }} color={`${resultView === 0 ? 'info' : 'light-info'}`} pill onClick={() => setResultView(0)}>
                {dataValidate?.length} {t('All')}
              </Badge>
              <Badge className='text-capitalize mx-50' style={{ fontSize: '11px' }} color={`${resultView === 1 ? 'success' : 'light-success'}`} pill onClick={() => setResultView(1)}>
                {dataValid?.length} {t('Valid')}
              </Badge>
              <Badge className='text-capitalize mx-50' style={{ fontSize: '11px' }} color={`${resultView === 2 ? 'danger' : 'light-danger'}`} pill onClick={() => setResultView(2)}>
                {dataInvalid?.length} {t('Invalid')}
              </Badge>
            </div>
          }
        ]}
        editAble={true}
        dataSource={resultView === 0 ? (dataValidate ?? []) : resultView === 1 ? (dataValid ?? []) : (dataInvalid ?? [])}
        columns={headerValidateExcelColumns ?? []}
        pagination={{
          total: (resultView === 0 ? (dataValidate ?? []) : resultView === 1 ? (dataValid ?? []) : (dataInvalid ?? [])).length ?? 0,
          currentPage,
          pageSize,
          pageSizeOptions: [20, 50, 100, 200, 500, 1000],
          onChange: (page: number, pagerSize: number) => {
            setCurrentPage(page)
            setPageSize(pagerSize)
          },
          locale: localeLanguage?.gridTable?.pager,
          showTotal: (total: any, range: any) => `${range[0]}-${range[1]} / ${total} ${t ? t(localeLanguage?.gridTable?.pager?.items ?? t('items')) : 'items'}`
        }}
      />
    </div >
  )
}

export default TabValidateImportExcel
