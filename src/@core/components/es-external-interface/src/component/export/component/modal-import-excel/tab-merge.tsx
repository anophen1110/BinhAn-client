import { CheckSquare, XSquare } from 'becoxy-icons'
import { IFPropsDetail_TabMerge_ImportExcel } from '../type'
import React from 'react'
import { GridComponent } from 'es-grid-template'

const TabMergeImportExcel = (props: IFPropsDetail_TabMerge_ImportExcel) => {
  const {
    setValue,
    watch,
    windowSize,
    optionField,
    formatNumber
  } = props
  const t = (d: string) => {
    return d
  }

  return (
    <div className='box form-box__border'>
      <h5 className='m-0 form-box__border--title'>{t('Merge data fields')}</h5>
      <GridComponent
        format={{
          decimalSeparator: formatNumber?.decimalSeparator,
          thousandSeparator: formatNumber?.thousandSeparator
        }}
        key={'MapColumnImportExcel'}
        columns={[
          {
            headerText: 'Thông tin bắt buộc',
            field: 'isRequired',
            type: 'checkbox',
            editEnable: true,
            textAlign: 'center',
            template: (data) => {
              return <>
                {
                  data.rowData?.isRequired ? < CheckSquare color='green' fontSize={18} /> : <XSquare color='red' fontSize={18} />
                }
              </>
            },
            width: 80,
            minWidth: 80,
            maxWidth: 80
          },  
          {
            headerText: 'Cột trên cơ sở dữ liệu',
            field: 'header',
            width: 300,
            minWidth: 250,
            maxWidth: 350
          },
          {
            headerText: 'Cột trên tập tin excel',
            field: 'column',
            editType: 'select',
            editEnable: true,
            editSelectSettings: {
              options: optionField ?? []
            },
            visible: watch ? ('dataMap').length > 0 : false,
            template: (row) => { return optionField?.find((e) => e.value === row.rowData.column)?.label },
            width: 300,
            minWidth: 250,
            maxWidth: 350
          }
        ]}
        editAble={true}
        dataSource={watch?.('dataMap') ?? []}
        height={windowSize.innerHeight - 410}
        onDataChange={(val: any[]) => setValue?.('dataMap', [...val])}
      />
    </div>
  )
}

export default TabMergeImportExcel
