import React, { useState } from 'react'
import { Badge } from 'reactstrap'
import { IFNumberFormat } from '../type'
import { GridComponent } from 'es-grid-template'
import { localeLanguage } from '../utils'

export interface IFPropsDetail {
  dataError: any[]
  windowSize: any
  formatNumber?: IFNumberFormat
  pageOptions: number[]
  pageSizeDefault: number
  headerHandleErrorExcelColumns: any[]
}

const TabHandleErrorImportExcel = (props: IFPropsDetail) => {
  const {
    dataError,
    windowSize,
    formatNumber,
    pageSizeDefault,
    headerHandleErrorExcelColumns
  } = props

  const t = (d: string) => {
    return d
  }
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(pageSizeDefault)

  return (
    <div className='box form-box__border w-100'>
      <h5 className='m-0 form-box__border--title'>{t('Error result')}</h5>
      <GridComponent
        format={{
          decimalSeparator: formatNumber?.decimalSeparator,
          thousandSeparator: formatNumber?.thousandSeparator
        }}
        key='HandleErrorExcel'
        height={windowSize.innerHeight - 500}
        toolbarItems={[
          {
            template: <div style={{ fontFamily: 'Montserrat,Helvetica,Arial,serif' }}>
              <Badge className='text-capitalize mx-50' style={{ fontSize: '11px' }} color={'danger'} pill>
                {dataError.length} {t('Invalid')}
              </Badge>
            </div>
          }
        ]}
        editAble={true}
        dataSource={dataError}
        columns={headerHandleErrorExcelColumns}
        pagination={{
          total: dataError.length ?? 0,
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

export default TabHandleErrorImportExcel
