/* eslint-disable no-unused-vars */
// ** Third Party Components
import { Scrollbars } from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import GridTableTemplate from "@components/grid-table-template-2"
import { Button, ModalBody, Row, Col } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Fragment, useContext, useEffect, useState } from 'react'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { headerPaymentColumns } from '../columns'
import { AdvanceReimbursementContext, IContext } from '../useContext'
import { useForm, UseFormSetValue } from 'react-hook-form'
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAdvanceRequest } from '@src/views/advance-request/hooks'
import { generateUUID, isNullOrUndefined, messageHtmlBoxError, notificationError } from 'react-table-edit'
import { renderFilter } from '@src/utility/Common'
import { useCurrency } from '@src/redux/pim/hook/currency'
import { SelectBox } from '@components/select'
import { TextInput } from '@components/input'
import Sidebar from '@components/sidebar'
import { IFAdvanceReimbursementDetail } from '@src/domain/models/IAdvanceReimbursementDetail'
import { IFAdvanceReimbursement } from '@src/domain/models/IAdvanceReimbursement'

interface IProps {
  onLoad?:any,
  setValues: UseFormSetValue<IFAdvanceReimbursement>
}
const SidebarPayment = (props: IProps) => {
  const { t } = useTranslation()
  // ** Props
  const { 
    onLoad,
    setValues
  } = props
  const {
    openModalSub,
    handleModalSub,
    typeModalSub,
    setTypeModal,
    windowSize

  } = useContext<IContext>(AdvanceReimbursementContext)

  const { getAdvanceRequestDetailPagingApi, checkInit } = useAdvanceRequest()
  const { getListCurrencyApi } = useCurrency()

  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState<number>(0)
  const [dataSelected, setDataSelected] = useState<any[]>([])
  const [optionCurrency, setOptionCurrency] = useState<any[]>([])

  const defaultValues: IFAdvanceRequest = {
    totalAmountRequest: 0,
    totalAmountRequestQd: 0,
    totalAmountAdvance: 0,
    amountPaid: 0,
    amountPaidQd: 0,
    advanceRequestDetails: [],
    advanceDate: new Date(),
    requestDate: new Date(),
    refDocument:[],
    listReceiptGoods: []
  }
  const formSchema = yup.object().shape({

  })
  const {
    control,
    setValue,
    watch,
    reset,
    getValues,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<IFAdvanceRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const handleSidebarOpened = () => {
    getListCurrencyApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          const newrs = rs?.map((a: any) => ({ ...a, value: a.key, key: a.key, label: a.key, id: a.value, code: a.key, name: a.label }))
          setTimeout(() => {
            setOptionCurrency(newrs)
          }, 100)
        }
      })
      .catch(() => notificationError(t('getDataError')))
  }

  const handleSidebarClosed = () => {
    clearErrors()
    reset()
    handleModalSub()
    setData([])
    setTotalItem(0)
    setDataSelected([])
    setValues('advanceReimbursementDetails', [])
  }

  const defaultValueDetail: IFAdvanceReimbursementDetail = {
    amountAdvance:0,
    amount:0,
    amountVariance:0
  }
  const rowSelected = (args: IRowSelected): void => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected.map((e: any) => {
        const x = {
          ...defaultValueDetail, 
          ...e,
          advanceRequestDetailId:e.id,
          amountAdvance:e.requestAmount ?? 0,
          amount:0
        }
        x.amountVariance = x.amountAdvance - x.amount
        return x
      }))
    }
  }

  const getData = () => {
    const listKeyOr: any[] = []
    const listDateRange: any[] = []
    const querySelect: any[] = []
    if (!isNullOrUndefined(watch('code'))) {
      querySelect.unshift({ key: 'advanceRequestCode', value: watch('code') ?? '', ope: '==', predicate: ';' })
    }
    if (!isNullOrUndefined(watch('currencyCode'))) {
      querySelect.unshift({ key: 'currencyCode', value: watch('currencyCode') ?? '', ope: '==', predicate: ';' })
    }
    const filter = renderFilter([], querySelect, listKeyOr, listDateRange)
    getAdvanceRequestDetailPagingApi({
      Keyword:searchTerm,
      Status: 0,
      Filter: filter,
      Order: 'createdDate;desc',
      PageNumber: currentPage,
      PageSize: rowsPerPage
    })
      .unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setData(rs?.items.map((e: any) => ({
            ...e
          })))
          setTotalItem(rs.totalCount)
        }, 100)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }
  useEffect(() => {
    if (checkInit && openModalSub) {
      getData()
    }
  }, [openModalSub, currentPage, searchTerm, watch('code'), watch('currencyCode')])

  useEffect(() => {
    if (openModalSub) {
      handleSidebarOpened()
    }
  }, [openModalSub])

  const CheckDuplicates = (data: any, selectedColumns: any) => {
    let rowCounts:any = {}
    let status:any = false
    data.forEach((row:any, index:any) => {
      const key = JSON.stringify(selectedColumns.map((col:any) => row[col])) // Chỉ lấy các cột được chọn để kiểm tra trùng lặp
      if (key !== rowCounts && index > 0) {
        status = true
      } else {
        rowCounts = key
      }
    })
    return status
  }
  const onSubmit = () => {
    const duplicates = CheckDuplicates(dataSelected, ["vendorCode"])
    if (duplicates && dataSelected.length > 1) {
      messageHtmlBoxError(t, ['Vui lòng chọn lại cùng nhà cung cấp'])
    } else {
      const obj = dataSelected[0]
      setValues('currencyId', obj?.currencyId)
      setValues('currencyCode', obj?.currencyCode)
      setValues('currencyName', obj?.currencyName)
      setValues('advanceReimbursementDetails', dataSelected?.map((a: any) => ({ ...a, id: undefined, rowId: generateUUID()})))
      onLoad(dataSelected)
      handleModalSub()
    }
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="me-1" disabled={dataSelected.length === 0} onClick={onSubmit}>
          {t('Confirm')}
        </Button>
        <Button color="secondary" outline className="me-1" onClick={handleSidebarClosed}>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const selectedTemplate = () => {
    return (
      <div className='bar__action-right d-flex'>
        <div >
          <span className="text-nowrap m-60 mx-1">
            {t('Selected')} {dataSelected.length}
          </span>
        </div>
      </div>
    )
  }

  const toolbarTemplate: any = [
    {
      template: dataSelected.length > 0 && selectedTemplate,
      align: 'right'
    }
  ]

  return (
    <Sidebar
      open={openModalSub}
      toggleSidebar={handleModalSub}
      width={1000}>
      <ModalHeader
        typeModal={typeModalSub}
        handleModal={handleModalSub}
        title={t('AdvanceRequest')}
        style={{ backgroundColor: '#f8f8f8 !important' }}
      />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={windowSize.innerHeight - 120}
        autoHeightMax={windowSize.innerHeight - 120}
        className='customizer-content'
      >
        <ModalBody>
          <Row className="gy-1 mt-0">
            <Col lg={12} md={6} xs={12}>
              <TextInput
                control={control}
                name='code'
                type='text'
                label={t('AdvanceRequestCode')}
                required={false}
                labelSize='label-small'
              />
            </Col>
            <Col lg={12} md={6} xs={12}>
              <SelectBox
                options={optionCurrency}
                control={control}
                name="currencyCode"
                required={false}
                isClearable={true}
                label={t("Currency")}
                placeholder={t("Select")}
                labelSize="label-small"
                callback={(e: any) => {
                  setValue('currencyId', e?.id)
                  setValue('currencyName', e?.name)
                  if (e?.key === 'VND') {
                    setValue('exchangeRate', 1)
                    setValue('calculation', '*')
                  } 
                }}
                errors={errors.currencyCode}
              />
            </Col>
          </Row>
          <div className='mt-1 table-edit'>
            <GridTableTemplate
              resource="table-Purchase-ProductOrder"
              idTable="table-Purchase-ProductOrder"
              height={windowSize?.innerHeight - 750}
              dataTable={data}
              columns={headerPaymentColumns}
              allowFilter={false}
              allowSort={false}
              allowPaging={true}
              allowResizing={true}
              showPagination={true}
              setCurrentPage={setCurrentPage}
              pageSize={rowsPerPage}
              setPageSize={setRowsPerPage}
              totalItem={totalItem}
              dataSelected={dataSelected}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              showToolbar={true}
              showColumnChooser={false}
              rowSelected={rowSelected}
              toolbarTemplate={toolbarTemplate}
              typeSelect='Multiple'
            />
          </div>

        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1 align-align-items-center"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Sidebar>
  )
}

export default SidebarPayment
