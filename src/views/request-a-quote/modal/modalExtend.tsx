// ** React Imports
import { Fragment, useContext, useState } from 'react'
// ** Third Party Components
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import {
  Button,
  Form,
  Modal,
  ModalBody
} from 'reactstrap'
// ** Styles Imports
import ModalHeader from '@components/modal-header'
import { MODULECODE } from '@src/domain/constants'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { IFDataRequestQuote } from '@src/domain/models/IRequestAQuote'
import { IFDataRequestQuoteDetail } from '@src/domain/models/IRequestAQuoteDetail'
import { isObjEmpty, mapObject } from '@src/utility/Utils'
import { useTranslation } from 'react-i18next'
import { headerColumns } from '../columns'
import { useRequestQuote } from '../hooks'
import { IContext, RequestAQuoteContext } from '../useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import { mapObjectError } from '@src/utility/context/map-object'
import Scrollbars from 'react-custom-scrollbars-2'
import TableExtend from '../components/tab-extend'
import { ModalButtonSubmit } from '@src/utility/render-button'

const ModalExtendComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const {editRequestQuoteApi, checkInit } = useRequestQuote()

  const { openModal, handleModal, dataItem, setDataItem, typeModal, windowSize } = useContext<IContext>(RequestAQuoteContext)
  const listObjectDate = headerColumns.filter((a: any) => a.typeFilter === 'DateRange').map((x: any) => x.field)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const defaultValues: IFDataRequestQuote = {
    code: '',
    name: '',
    description: '',
    status: 0,
    requestDate: new Date(),
    dueDate: undefined,
    storeId: undefined,
    storeCode: '',
    storeName: '',
    channelId: undefined,
    channelCode: '',
    channelName: '',
    customerId: undefined,
    customerCode: undefined,
    customerName: undefined,
    phone: '',
    email: '',
    address: '',
    employeeId: undefined,
    note: '',
    isAuto: true,
    priority: 0,
    typeQuote: 0,
    reference: [],
    moduleCode: MODULECODE.YCBG,
    isVersion: undefined
  }

  const defaultValueDetail: IFDataRequestQuoteDetail = {
    status: 0,
    isMoq: false,
    currency: 'VND',
    currencyName: 'VND',
    exchangeRate: 1,
    currencyBuy: 'VND',
    currencyNameBuy: 'VND',
    exchangeRateBuy: 1
  }
  const [dataDetail, setDataDetail] = useState<IFDataRequestQuoteDetail[]>([{ ...defaultValueDetail }])

  const formSchema = yup.object().shape({
    
  })

  const {
    setValue,
    reset,
    handleSubmit,
    clearErrors,
    setError,
    formState: {  }
  } = useForm<IFDataRequestQuote>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  //#region open
  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (typeModal !== 'Copy' || name !== 'code') {
            setValue(name, value)
          }
          if (name === 'file') {
            setListFile(value ?? [])
          } else if (name === 'requestQuoteDetail') {
            setDataDetail((value ?? []).map((a: any) => ({
              ...a, 
              status: typeModal === 'Copy' ? 6 : a.status,
              code: dataItem.code,
              employeeName: dataItem.employeeName
            })))
          }
        }
      )
     
    } 
  }

  // ** Function to closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setDataItem({})
    setListFile([])
    setDataDetail([{ ...defaultValueDetail }])
    setValue('isAuto', true) // Đảm bảo isAuto là true
  }

  //#region Function to reset fileds
  const handleCancel = () => {
    clearErrors()
    reset()
    setDataItem({})
    setListFile([])
    setDataDetail([{ ...defaultValueDetail }])
    setValue('isAuto', true) // Đảm bảo isAuto là true
    handleModal('modalExtend')
  }

  //#region lưu dữ liệu
  const onSubmit = (data: IFDataRequestQuote, isClose: boolean = false) => {
    const obj: IFDataRequestQuote = mapObject(data, listObjectDate)
    
    if (obj.requestDate && obj.dueDate && obj.dueDate < obj.requestDate) {
      setError(
        'dueDate', { type: 'custom', message: 'Hạn yêu cầu không được nhỏ hơn ngày yêu cầu' }
      )
      return
    }
    obj.file = listFile
    obj.requestQuoteDetail = dataDetail.map((a: IFDataRequestQuoteDetail, i: number) => ({
      ...a,
      // isMoq: a.isMoq === 1,
      displayOrder: i
    }))

    if (typeModal === 'Extend') {
      editRequestQuoteApi(obj).unwrap()
        .then((rs) => {
          if (rs.errors.length === 0) {
            if (isClose) {
              handleModalClosed()
              handleModal('modalExtend')
            } else {
              handleCancel()
            }
            notificationSuccess(t('editSuccess'))
          } else {
            mapObjectError(rs, setError, t)
            notificationError(t('editFailed'))
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
  }

  //#region footer buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModal.modalExtend}
      toggle={() => handleModal('modalExtend')}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
      >
        <ModalHeader
          handleModal={() => handleModal('modalExtend')}
          typeModal={typeModal}
          title='Extend'
        />
        <Scrollbars
          autoHide
          universal
          autoHeight
          autoHeightMin={180}
          autoHeightMax={windowSize.innerHeight - 180}
        >
          <ModalBody>
            <TableExtend
              openModal={openModal}
              data={dataDetail}
              setData={setDataDetail}
              typeModal={typeModal}
              defaultValue={defaultValueDetail}
            />
          </ModalBody>
        </Scrollbars>
        {typeModal === 'View' && <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
        }
       
        <ModalButtonSubmit
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          checkInit={checkInit}
          handClose={() => handleModal('modalExtend')}
          isView={typeModal === 'Extend'}
        />
      </Form>
    </Modal>
  )
}

export default ModalExtendComponent