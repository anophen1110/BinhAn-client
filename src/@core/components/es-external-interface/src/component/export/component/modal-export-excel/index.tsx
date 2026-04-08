/* eslint-disable indent */
import React, { Fragment, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ModalBody, Button, Row, Col, Form } from 'reactstrap'
import { Scrollbars } from 'react-custom-scrollbars-2'
import Sidebar from '../sidebar'
import ModalHeader from '../modal-header'
import TextInput from '../input/input-text'
import NumberInput from '../input/input-number'
import { IFDataExportExcelSetting, IFDataProps_ExportExcel } from '../type'
import defaultStyleExportSetting from './default-data'
import StyleInput from '../input/input-style/input-box'
import { exportApiCall } from '../request/index'
import { GridComponent } from 'es-grid-template'
import { notificationError } from '../notifications'

const ExportExcelComponent = ({ openModal, typeModal, handleModal, windowSize, dataItem, columns, columnGroups, stateid, url, dataOption, t }: IFDataProps_ExportExcel) => {
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [selectedGroups, setSelectedGroups] = useState<string[]>([])
  const [dataHead, setDataHead] = useState<any[]>([])

  const {
    control,
    reset,
    handleSubmit,
    clearErrors,
    getValues,
    setValue
  } = useForm<IFDataExportExcelSetting>({
    mode: 'onChange',
    defaultValues: defaultStyleExportSetting
  })

  const handleCancel = () => {
    handleModal('ExportExcelComponent')
  }

  useEffect(() => {
    if (openModal && typeModal === 'ExportExcel') {
      setValue('nameFile', dataItem?.nameFile ?? dataItem?.title)
      setValue('textTitle', dataItem?.title)
      setValue('textSubtitle', dataItem?.subTitle)
    }
  }, [openModal, dataItem])

  useEffect(() => {
    if (!openModal) {
      clearErrors()
      setDataSelected([])
      reset()
      setSelectedGroups([])
      getCombinedColumns()
    }
  }, [openModal])
  console.log(columns)
  
  const getCombinedColumns = () => {
    let combinedColumns: any[] = [...columns].map(a => ({...a, rowId: a.field}))
    selectedGroups.forEach((groupName) => {
      const item = columnGroups?.find((x) => x.label === groupName)
      if (item) {
        combinedColumns = [...combinedColumns, ...item.columns]
      }
    })
    setDataHead(combinedColumns)
    setDataSelected(combinedColumns)
  }

  useEffect(() => {
    getCombinedColumns()
  }, [columns, selectedGroups])

  const submit = (data: IFDataExportExcelSetting) => {
    const _transformedData = dataSelected.map(item => ({
      ...item,
      headerText: t(item.headerText),
      width: item.width ? Number(item.width) : undefined,
      minWidth: item.minWidth ? Number(item.minWidth) : undefined,
      maxWidth: item.maxWidth ? Number(item.maxWidth) : undefined
    }))
    exportApiCall({
      stateid,
      FilterOption: JSON.stringify(dataItem),
      columns: _transformedData,
      style: data,
      dataOption,
      title: getValues('textTitle'),
      subtitle: getValues('textSubtitle'),
      url
    })
      .then((rs: any) => {
        if (rs !== null) {
          const url = window.URL.createObjectURL(new Blob([rs]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', `${getValues('nameFile') ?? 'EEEE'}.xlsx`)
          document.body.appendChild(link)
          link.click()
          handleModal()
        } else {
          notificationError(t('export_error_http'))
        }
      })
      .catch((error) => {
        console.log(`${t('IE_Error export excel')}:`, error)
      })
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="me-1" onClick={handleSubmit(submit)}>
          {t('IE_Export')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline className="me-1">
          {t('IE_Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <>
      <Sidebar
        open={openModal}
        toggleSidebar={handleCancel}
        width={900}>
        <ModalHeader typeModal={typeModal} handleModal={() => handleCancel()} title={t('IE_Setting')} />
        <Scrollbars autoHeight autoHeightMax={windowSize.innerHeight - 105} autoHeightMin={windowSize.innerHeight - 105}>
          <Form id="form-general-info"
            className="todo-modal">
            <ModalBody>
              <div className='box form-box__border mb-2'>
                <h5 className='m-0 form-box__border--title'>{t('IE_Column customization')}</h5>
                <Row className="gy-1">
                  <Col lg={12} md={12} xs={12} className={"export_excel_table_config"}>
                    <GridComponent
                      key={'export_excel_table_config'}
                      dataSource={dataHead}
                      height={windowSize.innerHeight - 500}
                      showToolbar={false}
                      
                      columns={[
                        {
                          field: 'selection_column',
                          textAlign: 'center',
                          width: 40,
                          fixed: 'left'
                        },
                        {
                          type: 'string',
                          field: "headerText",
                          headerText: t('IE_Column name'),
                          textAlign: 'left',
                          template: (value) => { return t(value.rowData.headerText) },
                          width: 360,
                          minWidth: 320,
                          maxWidth: 400
                        }
                      ]}
                      selectionSettings={{
                        type: 'multiple',
                        mode: 'checkbox',
                        defaultSelectedRowKeys: dataSelected.map(item => item.field),
                        selectedRowKeys: dataSelected.map(item => item.field)
                      }}
                      rowSelected={(props) => {
                        setDataSelected(props.selected)
                      }}
                      editAble={false}
                    />
                  </Col>
                </Row>
              </div>
              <div className='box form-box__border'>
                <h5 className='m-0 form-box__border--title'>{dataItem.title}</h5>
                <Row className="gy-1">
                  <Col lg={8} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name="nameFile"
                      label={t("IE_NameFile")}
                      labelSize='label-small'
                      inLine={true}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name="textTitle"
                      label={t("IE_TitleReport")}
                      labelSize='label-small'
                      placeholder={t("IE_Report title content")}
                      inLine={true}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <TextInput
                      control={control}
                      name="textSubtitle"
                      label={t("IE_SubTitle")}
                      labelSize='label-small'
                      placeholder={t("IE_SubTitle content")}
                      inLine={true}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <StyleInput
                      control={control}
                      name="title"
                      disabledBackgroundColor={true}
                      label={t('IE_TitleReport')}
                      labelSize="label-small"
                    />
                  </Col>
                  <Col lg={4} md={6} xs={6}>
                    <NumberInput
                      control={control}
                      name="title.row"
                      label={t('IE_Row')}
                      labelSize="label-small"
                      min={0}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <StyleInput
                      control={control}
                      name="subtitle"
                      disabledBackgroundColor={true}
                      label={t('IE_SubTitle')}
                      labelSize="label-small"
                    />
                  </Col>
                  <Col lg={4} md={6} xs={6}>
                    <NumberInput
                      control={control}
                      name="subtitle.row"
                      label={t('IE_Row')}
                      labelSize="label-small"
                      min={0}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <StyleInput
                      control={control}
                      name="header"
                      label={t('IE_TitleTable')}
                      labelSize="label-small"
                    />
                  </Col>
                  <Col lg={4} md={6} xs={6}>
                    <NumberInput
                      control={control}
                      name="header.row"
                      label={t('IE_Row')}
                      labelSize="label-small"
                      min={0}
                    />
                  </Col>
                  <Col lg={8} md={12} xs={12}>
                    <StyleInput
                      control={control}
                      name="content"
                      label={t('IE_ContentTable')}
                      labelSize="label-small"
                    />
                  </Col>
                </Row>
              </div>
            </ModalBody>
          </Form>
        </Scrollbars>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Sidebar >
    </>
  )
}

export { ExportExcelComponent } 
