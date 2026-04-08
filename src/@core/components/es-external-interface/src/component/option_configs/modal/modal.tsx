import { useForm } from "react-hook-form"
import { Button, Col, Form, Modal, ModalBody, Row } from "reactstrap"
import { yupResolver } from "@hookform/resolvers/yup"
import { useTranslation } from "react-i18next"
import * as yup from "yup"
import React, { Fragment, useContext } from "react"
import { OptionConfigsContext } from "../useContext"
import Scrollbars from "react-custom-scrollbars-2"
import { CellChangeArgs, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { GridComponent } from "es-grid-template"
import { Trash2 } from "becoxy-icons"
import { generateUUID, isNumber, isObjEmpty, loginId } from "../../../func"
import api from "../../../ultility/api"
import { notificationError, notificationSuccess } from "../../../libs/notifications"
import ModalHeader from "../../../libs/modal-header"
import SelectTableBox from "../../../libs/select-table"
import TextInput from "../../../libs/input-text"
const ModalComponent = ({ optionSchema, checkInit, setCheckInit }: {
  optionSchema: any[]
  checkInit: number
  setCheckInit: any
}) => {
  const { t } = useTranslation()
  const {
    typeModal,
    openModalOrder,
    handleModalOrder,
    windowSize,
    dataRoot,
    setDataRoot
  } = useContext(OptionConfigsContext)

  const defaultValues: any = {
    id: generateUUID(),
    sortOrder: 0,
    isActive: true
  }

  const formSchema = yup.object().shape({
    title: yup
      .string()
      .required(t(`${t("Title")} ${t("isRequired")}`)),
    name: yup
      .string()
      .required(t(`${t("Name")} ${t("isRequired")}`))
  })

  const {
    control,
    handleSubmit,
    clearErrors,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Xóa hết hàng', label: 'Xóa hết hàng', position: 'Bottom', align: 'left' }
  ]
  
  const handleFormOpened = () => {
    if (typeModal === 'Edit' || typeModal === 'View') {
      if (!isObjEmpty(dataRoot)) {
        Object.entries(dataRoot).forEach(
          ([name, value]: any) => {
            setValue(name, value)
          }
        )
        let arr: any[] = []
        try {
          arr = JSON.parse(dataRoot?.value ?? '[]')
        } catch {
          arr = []
        }
        setValue('detail', arr)
      }
    }
  }

  const handleFormClosed = () => {
    reset()
    clearErrors()
    setDataRoot({})
  }

  const onSubmit = (data: any) => {
    setCheckInit(0)
    data.createdBy = loginId ?? ''
    data.value = JSON.stringify(data.detail?.map((a:any) => ({
      ...a, value: isNumber(a.value) ? Number(a.value) : a.value
    })) ?? [])
    api.configApi.optionconfigAddEditDelete({
      Action: typeModal,
      JData: JSON.stringify(data)
    }).then((rs) => {
      if (rs.errors === "") {
        setCheckInit(1)
        if (!data.continue) {
          handleFormClosed()
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
        }
        if (typeModal === 'Add') {
          notificationSuccess(t('addSuccess'))
        } else {
          notificationSuccess(t('editSuccess'))
        }
      } else {
        setCheckInit(2)
        notificationError(t(rs.errors))
      }
    }).catch(() => {
      setCheckInit(2)
      notificationError(typeModal === 'Add' ? t('addFailed') : t('editFailed'))
    })
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <div onClick={() => setValue('continue', true)}>
          <Button
            disabled={checkInit === 0}
            hidden={typeModal === 'View'}
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Apply")}
          </Button>
        </div>
        <div onClick={() => setValue('continue', false)}>
          <Button
            disabled={checkInit === 0}
            hidden={typeModal === 'View'}
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Save")}
          </Button>
        </div>
        <Button color="secondary" onClick={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)} outline>
          {t("Close")}
        </Button>
      </Fragment>
    )
  }

  return (
    <Modal
      isOpen={openModalOrder.modalAdd}
      toggle={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form
        id="form-general-info"
        className="todo-modal"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={typeModal} handleModal={() => handleModalOrder('modalAdd', openModalOrder.modalAdd)} title='Option configs' />
        <Scrollbars
          autoHeight
          autoHeightMin={windowSize.innerHeight - 200}
          autoHeightMax={windowSize.innerHeight - 200}>
          <ModalBody>
            <div className="box form-box__border mb-1">
              <h5 className="m-0 form-box__border--title">
                {t("General information")}
              </h5>
              <Row className="gy-1 mb-1">
                {/* <Col lg={6} md={6} xs={12}>
                  <TextInput
                    control={control}
                    name="stateId"
                    required={false}
                    inLine={false}
                    disabled={typeModal === 'View'}
                    label={"StateId"}
                    labelSize="label-medium"
                  />
                </Col> */}
                <Col lg={6} md={6} xs={12}>
                  <SelectTableBox
                    options={optionSchema}
                    control={control}
                    name="subSystem"
                    required={false}
                    inLine={false}
                    disabled={typeModal === 'View'}
                    label={"Phân hệ"}
                    labelSize="label-medium"
                  />
                </Col>

                <Col lg={6} md={6} xs={12}>
                  <TextInput
                    control={control}
                    name="title"
                    disabled={typeModal === 'View'}
                    required={true}
                    inLine={false}
                    label={t("Name")}
                    labelSize="label-medium"
                    errors={errors.title}
                  />
                </Col>

                <Col lg={6} md={6} xs={12}>
                  <TextInput
                    control={control}
                    name="name"
                    disabled={typeModal === 'View'}
                    required={true}
                    inLine={false}
                    label={t("Code")}
                    labelSize="label-medium"
                    errors={errors.name}
                  />
                </Col>

                <Col lg={12} md={12} xs={12}>
                  <GridComponent
                    key={'dataCEE'}
                    dataSource={watch('detail') ?? []}
                    summary={true}
                    toolbarItems={toolbarBottomItems}
                    defaultValue={{
                      typeValue: 'text'
                    }}
                    onDataChange={(val: any) => {
                      setValue('detail', val ?? [])
                    }}
                    onCellChange={(props: CellChangeArgs<any>, handleCallback: any) => {
                      handleCallback(props.rowData, props.indexRow)
                    }}
                    commandClick={(item) => {
                      if (item.id === 'DELETE') {
                        setValue('detail', item.rows)
                      }
                    }}
                    columns={[
                      {
                        field: '#',
                        headerText: 'STT',
                        textAlign: 'center',
                        width: 50,
                        minWidth: 50,
                        maxWidth: 70,
                        fixedType: 'left'
                      },
                      {
                        field: 'value',
                        headerText: 'Value',
                        textAlign: 'left',
                        editType: 'text',
                        visible: true,
                        editEnable: true,
                        width: 150,
                        minWidth: 150,
                        maxWidth: 250
                      },
                      {
                        field: 'typeValue',
                        headerText: 'Type',
                        textAlign: 'left',
                        editType: 'select',
                        editSelectSettings: {
                          options: [
                            {value: 'text', label: 'Text'},
                            {value: 'number', label: 'Number'},
                            {value: 'bool', label: 'Boolean'}
                          ],
                          inputKey: 'label'
                        },
                        visible: true,
                        editEnable: true,
                        width: 150,
                        minWidth: 150,
                        maxWidth: 250
                      },
                      {
                        field: 'label',
                        headerText: 'Label',
                        textAlign: 'left',
                        editType: 'text',
                        editEnable: true,
                        visible: true,
                        width: 400
                      },
                      {
                        field: 'color',
                        headerText: 'Color',
                        textAlign: 'left',
                        editType: 'color',
                        editEnable: true,
                        visible: true,
                        width: 150,
                        minWidth: 150,
                        maxWidth: 250
                      },
                      {
                        field: 'command',
                        visible: !(typeModal === 'View'),
                        textAlign: "center",
                        fixedType: 'right',
                        width: 50,
                        minWidth: 50,
                        maxWidth: 50,
                        commandItems: [{ id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]
                      }
                    ]}
                    editAble
                    allowResizing
                    t={t}
                    showEmptyText={false}
                  />
                </Col>
              </Row>
            </div>
          </ModalBody>
        </Scrollbars>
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