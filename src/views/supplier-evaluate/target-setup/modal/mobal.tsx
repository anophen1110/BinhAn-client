import ModalHeader from "@components/modal-header"
import { useForm } from "react-hook-form"
import { Button, Col, Form, Modal, ModalBody, Row } from "reactstrap"
import { yupResolver } from "@hookform/resolvers/yup"
import { useTranslation } from "react-i18next"
import * as yup from "yup"
import { Fragment, useContext } from "react"
import { TargetSetupContext } from "../useContext"
import { TextInput } from "@components/input"
import { SelectBox } from "@components/select"
import { isObjEmpty, newGuid } from "@src/utility/Utils"
import { useTargetSetupSet } from "../hooks"
import { notificationError, notificationSuccess } from '@components/notifications'
import { connectString, mapObjectError } from "@src/utility/context/map-object"
import { getOption } from "@src/utility/stores/getOption"

const ModalComponent = () => {
  const { t } = useTranslation()
  const {
    typeModal,
    openModal,
    handleModal,
    windowSize,
    dataItem
  } = useContext(TargetSetupContext)
  const { addApi, editApi, checkInit } = useTargetSetupSet()
  const status = getOption({ name: 'TRANG_THAI_SU_DUNG' })

  const defaultValues: any = {
    id: "",
    name: "",
    status: 1,
    description: ''
  }
  const formSchema = yup.object().shape({
    name: yup
      .string()
      .required(connectString(t, ['requestEnter']))
  })
  const {
    control,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const handleFormOpened = () => {
    if (typeModal === 'Edit' || typeModal === 'View') {
      if (!isObjEmpty(dataItem)) {
        Object.entries(dataItem).forEach(
          ([name, value]: any) => {
            setValue(name, value)
          }
        )
      }
    } else {

    }

  }

  const handleFormClosed = () => {
    reset()
    clearErrors()
  }
  const HandleData = (items: any) => {
    function setIds(category: any, parentId: any | null = null) {
      category.id = category?.guid ? category?.guid : category?.id ? category?.id : newGuid()
      category.parentId = parentId

      if (category.children && category.children.length > 0) {
        category.children.forEach((child: any) => setIds(child, category.id))
      }
    }

    const updatedItems = [...items]
    updatedItems.forEach((item: any) => setIds(item, item.parentId ?? null))

    return updatedItems
  }

  const flattenCategories = (category: any) => {
    const result: any = []
    function flatten(category: any, depth: any) {
      const flatCategory = {
        ...category,
        id: category?.id || category?.guid,
        sortOrder: category?.sortOrder ?? depth,
        status: category.status
      }
      result.push(flatCategory)
      if (category.children && category.children.length > 0) {
        for (const child of category.children) {
          flatten(child, depth + 1)
        }
      }
    }

    flatten(category, 0)

    return result
  }

  const onSubmit = (data: any) => {
    const item = [{ ...data, children: undefined }]
    const dataDetail = HandleData(item).flatMap((x: any) => flattenCategories(x))
    if (typeModal === 'Add') {
      addApi(dataDetail).unwrap().then((rs: any) => {
        if (rs.isValid === true) {
          handleFormClosed()
          handleModal()
          notificationSuccess(t('addSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('addFailed'))
        }
      })
        .catch(() => {
          notificationError(t('addFailed'))
        })
    } else {
      editApi({ detail: dataDetail }).unwrap().then((rs: any) => {
        if (rs.isValid === true) {
          handleFormClosed()
          handleModal()
          notificationSuccess(t('editSuccess'))
        } else {
          mapObjectError(rs, setError, t)
          notificationError(t('editFailed'))
        }
      })
        .catch((ex) => {
          notificationError(ex)
        })
    }
  }

  const hanSumbit = (data: any) => {
    const item = [{ ...data, children: undefined }]
    const dataDetail = HandleData(item).flatMap((x: any) => flattenCategories(x))
    addApi(dataDetail).unwrap().then((rs: any) => {
      if (rs.isValid === true) {
        handleFormClosed()
        notificationSuccess(t('addSuccess'))
      } else {
        mapObjectError(rs, setError, t)
        notificationError(t('addFailed'))
      }
    }).catch((ex) => notificationError(ex))
  }


  const renderFooterButtons = () => {
    return (
      <Fragment>
        {
          // eslint-disable-next-line multiline-ternary
          typeModal === 'Add' &&
            <>
              <Button
                disabled={checkInit === 1}
                color="primary"
                className="update-btn update-todo-item me-1"
              >
                {t("Save")}
              </Button>
              <Button
                disabled={checkInit === 1}
                onClick={handleSubmit((d) => hanSumbit(d))}
                color="primary"
                className="update-btn update-todo-item me-1"
              >
                {t("Lưu và Thêm")}
              </Button>
            </>
        }
        {typeModal === 'Edit' &&
          <Button
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Save")}
          </Button>
        }
        <Button color="secondary" onClick={handleModal} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      className='modal-dialog-centered modal-lg'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
    >
      <Form
        id="form-general-info"
        className="todo-modal"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal} handleModal={() => handleModal()} title='Target setup' />
        <div
          style={{ maxHeight: windowSize.innerHeight - 180, overflow: 'auto' }}
        >
          <ModalBody>
            <Row className="gy-1 mb-1">
              <Col lg={12} md={12} xs={12}>
                <TextInput
                  control={control}
                  name="name"
                  required={true}
                  label={t("Name target")}
                  labelSize="label-medium"
                  errors={errors.name}
                  disabled={typeModal === 'View'}
                />
              </Col>
              <Col lg={6} md={6} xs={6}>
                <SelectBox
                  control={control}
                  name="status"
                  label={t("Status")}
                  labelSize="label-medium"
                  errors={errors.status}
                  options={status}
                  placeholder={t("Select")}
                  disabled={typeModal === 'View'}
                />
              </Col>
              <Col lg={12} md={12} xs={12}>
                <TextInput
                  control={control}
                  name="description"
                  type="textarea"
                  label={t("Description")}
                  labelSize="label-medium"
                  errors={errors.description}
                  disabled={typeModal === 'View'}
                />
              </Col>
            </Row>
          </ModalBody>
        </div>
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