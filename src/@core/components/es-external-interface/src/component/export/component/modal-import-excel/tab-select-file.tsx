import { ArrowLeftCircle, Download } from 'becoxy-icons'
import { Button, Col, Input, Label, Row } from 'reactstrap'
import React, { useState } from 'react'
import { getSheetsExcel } from './utils'
import { notificationError } from '../notifications'
import SelectTableBox from '../select-table'
import NumberInput from '../input/input-number'
import { IFPropsDetail_TabSelect_ImportExcel } from '../type'
import { downloadTemplateApiCall } from '../request'

const TabSelectFileImportExcel = (props: IFPropsDetail_TabSelect_ImportExcel) => {
  const {
    stateId,
    setValue,
    getValues,
    control,
    errors,
    nameExportTemplate
  } = props
  const [isDragging, setIsDragging] = useState(false)
  const [optionSheetName, setOptionSheetName] = useState<any[]>([])
  const t = (d: string) => {
    return d
  }

  const hanldDrag = (e: any) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true)
    } else if (e.type === "dragleave") {
      setIsDragging(false)
    }
  }

  return (
    <div className='box form-box__border'>
      <Button color="link"
        onClick={() => {
          downloadTemplateApiCall({ stateId }, {}, 15000).then((res) => {
            if (res) {
              const url = window.URL.createObjectURL(res)
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', `${nameExportTemplate ?? `${stateId}_template`  }.xlsx`)
              document.body.appendChild(link)
              link.click()
            } else {
              notificationError(t('Tải tệp mẫu không thành công'))
            }
          })
        }}>
        <Download fontSize={14} className='me-50' />
        {t('Tải tệp mẫu')}
      </Button>
      <h5 className='m-0 form-box__border--title'>{t('Upload file')}</h5>
      <div
        className={`m-1 rounded d-flex flex-column align-items-center justify-content-center ${isDragging ? 'dragging-file' : 'no-dragging-file'}`}
        style={{ minHeight: '220px' }}
        draggable
        onDragEnter={hanldDrag}
        onDragLeave={hanldDrag}
        onDragOver={hanldDrag}
        onDrop={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsDragging(false)
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            getSheetsExcel(e.dataTransfer.files[0], setValue, setOptionSheetName)
          }
        }}>
        {getValues?.('file') ? <>
          <div className='mb-1 fs-5'>
            {getValues('file')?.name}
          </div>
          <Button tag={Label} outline className='me-75' size='md' color='primary'>
            <ArrowLeftCircle fontSize={18} className='me-50'></ArrowLeftCircle>
            {t('Select other file')}
            <Input type='file' onChange={(e: any) => {
              getSheetsExcel(e.target.files[0], setValue, setOptionSheetName)
            }} hidden accept='.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel' />
          </Button>
        </> : <>
          <div className='fs-4 bolder'>
            {t('Drag and drop files here')}
          </div>
          <div className='my-50'>
            {t('or')}
          </div>
          <Button tag={Label} outline className='me-75' size='md' color='primary'>
            <ArrowLeftCircle fontSize={18} className='me-50'></ArrowLeftCircle>
            {t('Select file')}
            <Input type='file' onChange={(e: any) => {
              getSheetsExcel(e.target.files[0], setValue, setOptionSheetName)
            }} hidden accept='.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel' />
          </Button>
          <div className='mt-1'>
            {t('Accepts .xls, .xlsx, .csv files')}
          </div>
        </>}
      </div>
      <Row className={`${getValues?.('file') ? '' : 'd-none'} m-0 gy-1`}>
        <Col lg={6} md={12} xs={12}>
          <SelectTableBox
            labelSize="d-flex form-row-inline label-medium"
            control={control}
            name="sheetId"
            label={t("Sheet name")}
            required={true}
            errors={errors?.sheetId}
            placeholder={t("Select")}
            options={optionSheetName}
          />
        </Col>
        <Col lg={6} md={12} xs={12}>
          <NumberInput
            control={control}
            name="headerRow"
            labelSize="d-flex form-row-inline label-medium"
            label={t("Header row")}
            errors={errors?.headerRow}
          />
        </Col>
      </Row>
    </div >
  )
}

export default TabSelectFileImportExcel
