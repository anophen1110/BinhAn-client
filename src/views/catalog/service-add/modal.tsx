// ** React Imports
import { Fragment, useContext, useEffect, useRef, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Modal, ModalBody, Button, Form, Label, Row, Col } from 'reactstrap'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import { isObjEmpty } from '@src/utility/Utils'
import { ServiceAddContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { useServiceAdd } from './hooks'
import { IFDataServiceAdd } from '@src/domain/models/IServiceAdd'
import {TextInput, FormulaInput, CurrencyInput} from '@components/input'
import {SelectBox} from '@components/select'
import ModalHeader from '@components/modal-header'
import { useCurrency } from '@src/redux/pim/hook/currency'
import { notificationError, notificationSuccess } from '@components/notifications'
import { mapObjectError, connectString } from '@src/utility/context/map-object'
import { getOption } from '@src/utility/stores/getOption'

const parameters: any[] = [
  {
    type: 'parameters',
    value: 'BHXN_CTY_DONG',
    label: 'BHXH (Công ty đóng)',
    description: 'Tự động tính dự trên mức lương đóng BH và tỷ lệ đóng trong hồ sơ nhân viên'
  },
  {
    type: 'parameters',
    value: 'BHTN',
    label: 'BHTN',
    description: 'Tự động tính dự trên mức lương đóng BH và tỷ lệ đóng trong hồ sơ nhân viên'
  }
]

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const ref = useRef(null)
  const { openModal, handleModal, dataItem, typeModal } = useContext(ServiceAddContext)
  const [listCurrency, setlistCurrency] = useState<any[]>([])
  // ** States
  const {
    addServiceAddApi,
    editServiceAddApi
  } = useServiceAdd()
  const {
    getListCurrencyApi
  } = useCurrency()
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  // ** States
  const formSchema = yup.object().shape({
    name: yup.string()
      .required(connectString(t, ['ServiceName', 'isRequired']))
      .max(255, connectString(t, ["ServiceName", 'must less than 255 characters']))
      .min(2, connectString(t, ["ServiceName", 'must greater than 2 characters'])),
    note: yup
      .string()
      .max(500, (t("Note") + t(" must less than 500 characters")))
  })
  const listMethod = [
    {
      value: 0,
      label: t('Fixed')
    }, {
      value: 1,
      label: t('Dynamic')
    }
  ]
  const defaultValues: IFDataServiceAdd = {
    id: "",
    code: "",
    name: "",
    description: "",
    calculationMethod: 0,
    price: 0,
    priceSyntax: "",
    minPrice: 0,
    maxPrice: 0,
    status: 1,
    displayOrder: 0,
    currencyCode: 'VND'
  }

  const {
    control,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    setError,
    formState: { errors }
  } = useForm<IFDataServiceAdd>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })


  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name.includes("Date") || name.includes("date")) {
            setValue(name, value ? new Date(value) : undefined)
          } else {
            setValue(name, value)
          }
        }
      )
    } else {
      reset()
    }
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    clearErrors()
    reset()
  }

  useEffect(() => {
    if (listCurrency.length === 0) {
      getListCurrencyApi({ $status: 1 })
        .unwrap()
        .then((rs: any) => {
          const newrs = rs?.map((a: any) => ({ ...a, value: a.key, key: a.key, label: a.key }))
          setlistCurrency(newrs)
        })
        .catch((ex:any) => {
          console.log(ex)
        })
    }
  }, [])
  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="mb-75 me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleModal} outline className="mb-75 me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }


  const onSubmit = (data: any) => {
    if (typeModal === 'Add') {
      addServiceAddApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModal()
            notificationSuccess(t('addSuccess'))
          } else {
            mapObjectError(rs, setError, t)
          }
        })
        .catch(() => notificationError(t('addFailed')))
    } else {
      editServiceAddApi(data).unwrap()
        .then((rs:any) => {
          if (rs.isValid === true) {
            handleModal()
            notificationSuccess(t("editSuccess"))
          } else {
            mapObjectError(rs, setError, t)
          }
        })
        .catch(() => notificationError(t('editFailed')))
    }
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
      scrollable
    >
      <Form id='form-modal-globalzone' className='todo-modal modal-form-content' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleModal} typeModal={typeModal} title="ServiceAdd" />
        <ModalBody>
          <Row className="m-0 gy-1 mb-2 me-1">
            <Col md={6} xs={12}>
              <TextInput
                control={control}
                name='code'
                label={t('ServiceCode')}
                labelSize='d-flex form-row-inline label-medium'
              />
            </Col>
            <Col md={12} xs={12}>
              <TextInput
                control={control}
                name='name'
                label={t('ServiceName')}
                required={true}
                labelSize='d-flex form-row-inline label-medium'
                errors={errors.name} />
            </Col>
            <Col md={12} xs={12}>
              <TextInput
                control={control}
                name='description'
                label={t('Description')}
                labelSize='d-flex form-row-inline label-medium'
                type='textarea'
                row={2}
                errors={errors.description} />
            </Col>
            <Col md={6} xs={12}>
              <SelectBox
                control={control}
                name="calculationMethod"
                label={t('CalculationMethod')}
                labelSize='d-flex form-row-inline label-medium'
                options={listMethod}
                placeholder={t("Select")}
              />
            </Col>
            <Col md={6} xs={12}>
              <SelectBox
                control={control}
                name="currency"
                label={t('Currency')}
                labelSize='d-flex form-row-inline label-medium'
                options={listCurrency}
                placeholder={t("Select")}
              />
            </Col>
            <Col md={6} xs={12}>
              <CurrencyInput
                control={control}
                name='price'
                label={t('FixPrice')}
                labelSize='d-flex form-row-inline label-medium'
                errors={errors.displayOrder} />
            </Col>
            <Col md={6} xs={12}>
            </Col>
            <Col md={6} xs={12}>
              <CurrencyInput
                control={control}
                name='minPrice'
                label={t('MinPrice')}
                labelSize='d-flex form-row-inline label-medium'
                errors={errors.displayOrder} />
            </Col>
            <Col md={6} xs={12}>
              <CurrencyInput
                control={control}
                name='maxPrice'
                label={t('MaxPrice')}
                labelSize='d-flex form-row-inline label-medium'
                errors={errors.displayOrder} />
            </Col>
            <Col xs={12}>
              <div className="d-flex form-row-inline label-medium">
                <Label className="form-label">
                  {t("PriceSyntax")}
                </Label>
                <div className='form-input-content'>
                  <Controller
                    name="priceSyntax"
                    control={control}
                    render={({ field: { value, onChange, ...props } }) => (
                      <FormulaInput
                        {...props}
                        type='textarea'
                        parameters={parameters}
                        value={value}
                        onChange={onChange}
                        ref={ref}
                      />
                    )}
                  />
                </div>
              </div>
            </Col>

            <Col md={6} xs={12}>
              <SelectBox
                control={control}
                name="status"
                labelSize='d-flex form-row-inline label-medium'
                label={t("Status")}
                placeholder={t("Select")}
                options={optionStatusActive}
              />
            </Col>

          </Row>
        </ModalBody>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )
}

export default ModalComponent
