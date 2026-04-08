// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'

// ** Third Party Components
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  TabContent,
  TabPane
} from 'reactstrap'
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
// ** Styles Imports
import { generateUUID, isObjEmpty } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { AdvanceRequestContext, IContext } from './useContext'
import TabDetail from "../advance-request/components/tab-detail"
import { IFAdvanceRequest } from '@src/domain/models/IAdvanceRequest'
import { useAdvanceRequest } from './hooks'
import { notificationError, notificationSuccess } from '@components/notifications'
import ModalBank from './sub-modal/modalBank'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { useObject } from '../object/hook'
import * as Icon from 'becoxy-icons'
import { MODULECODE, RESOURCECODE } from '@src/domain/constants'
import TabAttachFile from '../shared-modal/component/tabAttachFile'
import { userSubject } from '@src/configs/acl/ability'
import TabGeneral from '../advance-request/components/tab-general'
import { checkHasWorkflow } from '../workflow/utility/Utils'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import ModalFooterView from '@components/modal-footer-view'
import { checkNull } from '@src/utility/hooks/checkNull'
import { getOptionsObject } from '../shared-modal/function/getData'
import { useBanks } from '../catalog/bank/hook'
import { DynamicExtensionColumn } from '@esvndev/es-react-dynamic-column'
const MySwal = withReactContent(Swal)

const ModalComponent = () => {
  const { t } = useTranslation()
  const { getBankByObjectIdApi } = useObject()
  const { getListBoxBanksApi } = useBanks()
  const { editAdvanceRequestApi, checkInit } = useAdvanceRequest()

  // ** Props
  const {
    dataItem,
    setDataItem,
    openModal,
    handleModal,
    openModalBank,
    handleModalBank,
    windowSize,
    typeModal,
    optionPaymentMethod,
    optionVendor,
    setOptionVendor
  } = useContext<IContext>(AdvanceRequestContext)

  const hasWorkflow = checkHasWorkflow(userSubject.AdvanceRequest)
  const [listVendorBank, setListVendorBank] = useState<any[]>([])
  const [optionBank, setOptionBank] = useState<any[]>([])
  const [optionObject, setOptionObject] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const [formDataDynamic, setFormDataDynamic] = useState<any>({})

  const handleDynamicChange = (data: any) => {
    setFormDataDynamic(data)
  }
  const defaultValues: IFAdvanceRequest = {
    status: 1,
    code: '',
    type: 0,
    isAuto: true,
    arrayOrderCode: '',
    currencyCode: 'VND',
    calculation: '*',
    exchangeRate: 1,
    paymentMethodCode: '',
    totalAmountRequest: 0,
    totalAmountRequestQd: 0,
    totalAmountAdvance: 0,
    amountPaid: 0,
    amountPaidQd: 0,
    moduleCode: MODULECODE.DNTU,
    requestDate: new Date(),
    refDocument: [],
    advanceRequestDetails: [],
    id: generateUUID(),
    listReceiptGoods: []
  }

  const formSchema = yup.object().shape({
    code: yup.string().nullable().when([], {
      is: () => getValues('isAuto') === false,
      then: yup.string()
        .required(connectString(t, ['requestNumber', 'isRequired']))
        .matches(/^(?!.*[\u00C0-\u1FFF\u2C00-\uD7FF])\S+$/, t("notContainSpecialCharacters"))
        .max(50, connectString(t, ["requestNumber", "must less than 50 characters"]))
        .min(2, connectString(t, ["requestNumber", "must greater than 2 characters"]))
    })
    // employeeId: yup.string().nullable().required(connectString(t, ['requestEmployee', 'isRequired'])),
    // vendorId: yup.string().nullable().required(connectString(t, ['Vendor', 'isRequired'])),
    // requestDate: yup.date().nullable()
    //   .required(connectString(t, ['requestDate', 'isRequired']))
    //   .typeError(connectString(t, ['requestDate', 'isRequired'])),
    // advanceDate: yup.date().nullable()
    //   .required(connectString(t, ['ExpectedPaymentDateDes', 'isRequired']))
    //   .typeError(connectString(t, ['ExpectedPaymentDateDes', 'isRequired'])),
    // reason: yup
    //   .string()
    //   .nullable()
    //   .max(1000, connectString(t, ["AdvanceReason", "must less than 1000 characters"])),
    // note: yup
    //   .string()
    //   .nullable()
    //   .max(1000, connectString(t, ["Note", "must less than 1000 characters"]))
  })

  const validate = {
    vendorBankId: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Bank'])),
    vendorBankOwner: yup
      .string()
      .nullable()
      .required(connectString(t, ['requestEnter', 'AccountName']))
      .max(250, connectString(t, ["AccountName", "must less than 250 characters"])),
    vendorBankNumber: yup
      .string()
      .nullable()
      .required(connectString(t, ['requestEnter', 'AccountNumber']))
      .max(250, connectString(t, ["AccountNumber", "must less than 250 characters"]))
  }
  //const formSchemaDetail = yup.object().shape(validate)

  const {
    control,
    setValue,
    watch,
    reset,
    handleSubmit,
    getValues,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<IFAdvanceRequest>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  // focus input file when errors
  useEffect(() => {
    // @ts-ignore
    const firstErrorKey = Object.keys(errors).find((key: any) => errors[key])
    if (firstErrorKey) {
      (document.querySelector(
        `input[name="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus();

      (document.querySelector(
        `input[form="${firstErrorKey}"]`
      ) as HTMLInputElement | null)?.focus()
    }
  }, [errors])

  const handleModalOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name !== null) {
            setValue(name, value)
            if (name.includes("Date") || name.includes("date")) {
              setValue(name, checkNull(value) ? new Date(value) : undefined)
            }
            if (name === 'vendorId') {
              getBankByObjectIdApi(value)
                .unwrap()
                .then((rs: any) => {
                  setListVendorBank(rs)
                }).catch(() => notificationError(t('getDataError')))
            } else if (name === 'files') {
              setListFile(value ?? [])
            } else if (name === 'advanceRequestDetails') {
              const checkdouble = value.filter((x: any) => !!x.id).filter((a: any, i: any) => value.findIndex((s: any) => a.purchaseOrderCode === s.purchaseOrderCode) === i)
              setValue('refDocument', checkdouble.map((x: any) => ({ refId: x?.purchaseOrderId, refCode: x?.purchaseOrderCode, refResourceCode: RESOURCECODE.PO })).filter((x: any) => x.refId))
              setValue('advanceRequestDetails', [...value]?.map((a: any) => ({ ...a, rowId: a.id })))
            }
          }
        }
      )
      if (dataItem.vendorId) {
        if (!optionVendor.some((x: any) => x.value === dataItem.vendorId)) {
          setOptionVendor([
            ...optionVendor,
            {
              value: dataItem.vendorId,
              label: dataItem.vendorName,
              key: dataItem.vendorCode,
              image: dataItem.vendorImage
            }
          ])
        }
      }
    }
    if (typeModal === 'Add') {
      getOptionsObject({ setOption: setOptionObject, typeObject: 0 })
    }

    getListBoxBanksApi({ $status: 1 }).unwrap()
      .then((rs: any) => {
        if (rs) {
          setOptionBank(rs)
        }
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })
  }
  const handleClear = () => {
    clearErrors()
    reset()
    setDataItem({})
    setActiveTab(0)
    setListFile([])
    setValue('advanceRequestAttachs', [])
    setValue('advanceRequestDetails', [])
  }

  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    if (openModal) {
      if (typeModal !== 'View') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmCancel'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Confirm'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            handleClear()
            handleModal()
          }
        })
      } else {
        handleClear()
        handleModal()
      }
    }
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    if (typeModal !== 'View') {
      return (
        <Fragment>
          {hasWorkflow &&
            <Button
              disabled={!checkInit}
              color="primary"
              className="mb-75 me-1"
              onClick={() => {
                setValue('isTransferProcess', true)
                setValue('typeSubmit', 1)
                handleSubmit(onSubmit)()
              }}>
              {t('SaveAndApproval')}
            </Button>
          }
          {typeModal !== 'View' && <Button
            color='primary'
            disabled={!checkInit}
            onClick={() => {
              setValue('typeSubmit', 1)
              handleSubmit(onSubmit)()
            }}
            className='mb-75 me-1'>
            {t('Save and Close')}
          </Button>}
          <Button color='secondary' onClick={handleModalClosed} outline className='mb-75 me-1'>
            {t('Close')}
          </Button>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <ModalFooterView
            createdDate={dataItem?.createdDate}
            updatedDate={dataItem?.updatedDate}
            createdByName={dataItem?.createdByName}
            updatedByName={dataItem?.updatedByName}
            handleModal={handleModalClosed}
            data={dataItem}
          />
        </Fragment>
      )
    }
  }

  const onSubmit = async (data: any) => {
    if (watch('advanceRequestDetails')?.length === 0) {
      return notificationError(t('RequestEnterDetail'))
    }
    // try {
    //   await yup.array().of(formSchemaDetail).validate(watch('advanceRequestDetails'), { abortEarly: false })
    // } catch (validationErrors: any) {
    //   const errors = validationErrors.inner?.map((err: any) => connectString(t, [err.message]))
    //   setActiveTab(0)
    //   notificationError(errors.join('\n'))
    //   return
    // }
    const obj = {
      ...data,
      ...(formDataDynamic ?? {}),
      hasWorkflow,
      files: listFile,
      ListDetail: watch('advanceRequestDetails')?.map((a: any, i: number) => ({ ...a, sortOrder: i + 1 }))
    }
    if (typeModal === 'Edit') {
      editAdvanceRequestApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            if (watch('typeSubmit') === 1) {
              handleModal()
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

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
          <div className='d-flex align-items-center'>
            <h5 className='modal-title'>
              {typeModal === 'Edit' ? <>
                <Icon.Edit fontSize={17} className='me-1' />
              </> : <>
                <Icon.Plus fontSize={17} className='me-1' />
              </>}
              {t('AdvanceRequest')}
            </h5>
          </div>
          <div className='todo-item-action d-flex align-items-center'>
            <Icon.X
              className='fw-normal mt-25 cursor-pointer'
              fontSize={20}
              onClick={handleModalClosed}
            />
          </div>
        </div>
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <section>
              <Row className="m-0 gy-50">
                <TabGeneral
                  control={control}
                  errors={errors}
                  watch={watch}
                  getValues={getValues}
                  setValue={setValue}
                  clearErrors={clearErrors}
                  typeModal={typeModal}
                />
              </Row>
            </section>


            <DynamicExtensionColumn
              stateId={userSubject.AdvanceRequest}
              dataItem={dataItem}
              onDataChange={handleDynamicChange}
              windowSize={windowSize}
            />
            <section>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="m-0"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selectedItem={activeTab}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${t('AdvanceDetail')} (${watch('advanceRequestDetails')?.length ?? 0})`} />
                  <TabItemDirective headerText={`${t('File attached')} (${listFile?.length ?? 0})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <TabDetail
                      watch={watch}
                      setValue={setValue}
                      typeModal={typeModal}
                      windowSize={windowSize}
                      optionPaymentMethod={optionPaymentMethod}
                      optionBank={optionBank}
                      optionObject={optionObject}
                      setOptionObject={setOptionObject}
                      validate={validate}
                    />
                  </TabPane>
                  <TabPane tabId={1}>
                    <TabAttachFile
                      id={dataItem?.id}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={editAdvanceRequestApi}
                      userSubject={userSubject.AdvanceRequest}
                    />
                  </TabPane>
                </TabContent>
              </div>
            </section>

          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
      <ModalBank
        listVendorBank={listVendorBank}
        watch={watch}
        getValues={getValues}
        setValue={setValue}
        openModal={openModalBank}
        handleModal={handleModalBank}
        windowSize={windowSize}
      />
    </Modal>
  )
}

export default ModalComponent