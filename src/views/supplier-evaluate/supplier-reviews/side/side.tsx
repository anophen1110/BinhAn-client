import { Fragment, useContext, useEffect, useState } from "react"
import { SupplierReviewsContext } from "../useContext"
import { Button, Col, Form, ModalBody, Row } from "reactstrap"
import ModalHeader from "@components/modal-header"
import { useTranslation } from "react-i18next"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import Sidebar from '@components/sidebar'
import { TextInput } from "@components/input"
import { SelectBox } from "@components/select"
import { useTargetSetupSet } from "../../target-setup/hooks"
import { newGuid, typeDecimal } from "@src/utility/Utils"
import NumericInputCustom from "@components/input/numeric-input"
import Scrollbars from "react-custom-scrollbars-2"
import { mapObjectError, connectString } from "@src/utility/context/map-object"
import { notificationError } from "@components/notifications"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { getOption } from "@src/utility/stores/getOption"
const SideSupplierReviews = () => {
  const {
    windowSize,
    openModalOrder,
    handleModalOrder,
    setDataChildren,
    dataChildren,
    criteriaGroup,
    setOpenCollectTops,
    setDataOpenRoot
  } = useContext(SupplierReviewsContext)
  const { t } = useTranslation()
  const { addApi, getListBoxApi } = useTargetSetupSet()
  const [dataParent, setDataParent] = useState<any>([])
  const defaultValues: any = {
    id: "",
    name: "",
    methodEvaluete: 1,
    status: 1,
    formula: "",
    description: ''
  }
  const dataMethodEvaluete = getOption({name: 'MethodEvaluete'})

  const formSchema = yup.object().shape({
    name: yup
      .string()
      .required(t(`${t("Name target")} ${t("isRequired")}`))
      .max(255, connectString(t, ["Name target", "must less than 255 characters"]))
      .min(2, connectString(t, ["Name target", "must greater than 2 characters"])),

    criteriaGroupId: yup
      .string()
      .required(t(`${t("criteriaGroupId")} ${t("isRequired")}`))
      .typeError(`${t('This field cannot be empty')}`),

    description: yup
      .string()
      .max(255, connectString(t, ["Description", "must less than 255 characters"]))
      .nullable()
      .typeError(`${t('This field cannot be empty')}`),

    note: yup.string()
      .max(255, connectString(t, ["Note", "must less than 255 characters"]))
      .nullable()
      .typeError(`${t('This field cannot be empty')}`)
  })
  const {
    control,
    setError,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })

  const handleFormClosed = () => {
    reset()
    setDataParent([])
    setDataParentsByCriteriaGroup([])
    handleModalOrder('side', openModalOrder.side)
  }
  const onSubmit = (data: any) => {
    data.id = newGuid()
    addApi([data]).unwrap().then((rs: any) => {
      if (rs.isValid === true) {
        const item = { ...data, children: dataParent }
        if (!dataChildren.some((a: any) => a.id === data.criteriaGroupId)) {
          // nếu danh sách ko có nhóm tiêu chí của tiêu chí vừa thêm
          dataChildren.push({ id: data.criteriaGroupId, name: data.criteriaGroupName, items: [item] })
          setDataChildren(dataChildren)
        } else {
          setDataChildren((old: any) => old?.map((x: any) => {
            if (x.id === item.criteriaGroupId) {
              if (isNullOrUndefined(item?.parentId)) {
                // ko có thuộc tiêu chí nào
                return {
                  ...x,
                  items: [...(x?.items ?? []), item]
                }
              } else {
                return {
                  ...x,
                  items: x.items?.map((a: any) => {
                    if (a.id === item?.parentId) {
                      return {
                        ...a,
                        children: [...(a?.children ?? []), item]
                      }
                    }
                    return a
                  })
                }
              }
            }
            return x
          }))
        }
        setOpenCollectTops((x: any) => [...x, item.id])
        setDataOpenRoot((x: any) => [...x, item.id])
        handleFormClosed()
      } else {
        mapObjectError(rs, setError, t)
        notificationError(t('addFailed'))
      }
    })
      .catch(() => {
        notificationError(t('addFailed'))
      })

  }

  const [dataParentsByCriteriaGroup, setDataParentsByCriteriaGroup] = useState<any>(null)
  const [dataParents, setDataParents] = useState([])

  useEffect(() => {
    if (openModalOrder.side) {
      getListBoxApi().unwrap().then((rs: any) => {
        setDataParents(rs)
      }).catch(ex => console.log(ex))
    }
  }, [openModalOrder.side])
  const handCriteriaGroup = (e: any) => {
    const d = dataParents.filter((i: any) => i?.criteriaGroupId === e.value)
    setDataParentsByCriteriaGroup(d)
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" type="submit" className="me-1"
        >
          {t('Save')}
        </Button>
        <Button color="secondary" outline className="me-1" onClick={() => handleFormClosed()}>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  return (
    <Sidebar
      open={openModalOrder.side}
      width={800}
      toggleSidebar={() => handleModalOrder('side', openModalOrder.side)}>
      <Form
        id="form-general-info"
        className="todo-modal"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Scrollbars
          className='customizer-content'
          style={{ height: `calc(${windowSize.innerHeight - 58}px)` }}>
          <ModalHeader typeModal='Edit' handleModal={() => handleModalOrder('side', openModalOrder.side)} title='Tiêu chí đánh giá' style={{ backgroundColor: '#f8f8f8 !important' }} />
          <ModalBody>
            <section>
              <Row className="gy-1 mb-1">
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name="name"
                    required={true}
                    label={t("Name target")}
                    labelSize="label-medium"
                    errors={errors.name}
                  //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="criteriaGroupId"
                    required={true}
                    label={t("Thuộc nhóm tiêu chí")}
                    labelSize="label-medium"
                    options={criteriaGroup}
                    placeholder="chọn"
                    callback={(val: any) => {
                      setValue('criteriaGroupName', val?.label)
                      handCriteriaGroup(val)
                    }}
                    errors={errors.criteriaGroupId}
                  //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="parentId"
                    label={t("Thuộc")}
                    placeholder={t("Select")}
                    labelSize="label-medium"
                    options={(dataParentsByCriteriaGroup ? dataParentsByCriteriaGroup : dataParents)}
                  />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <SelectBox
                    control={control}
                    name="methodEvaluete"
                    label={t("Method evaluate")}
                    //required={true}
                    labelSize="label-medium"
                    errors={errors.methodEvaluete}
                    options={dataMethodEvaluete}
                    placeholder={t("Select")}

                  />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name="maximumScore"
                    label={t("Điểm tối đa")}
                    labelSize="label-medium"
                    errors={errors.maximumScore}
                    decimalScale={typeDecimal('quantity')} />
                </Col>
                <Col lg={6} md={12} xs={12}>
                  <NumericInputCustom
                    control={control}
                    name="passingScore"
                    label={t("Điểm đạt")}
                    labelSize="label-medium"
                    errors={errors.passingScore}
                    decimalScale={typeDecimal('quantity')} />
                </Col>
                <Col lg={12} md={12} xs={12}>
                  <TextInput
                    control={control}
                    name="description"
                    type="textarea"
                    //required={true}
                    label={t("Description")}
                    labelSize="label-medium"
                    errors={errors.description}
                  // disabled={
                  //   (typeModal === "Edit" && dataItem.isLock === 1) ?? true
                  // }
                  />
                </Col>
              </Row>
            </section>
          </ModalBody>
        </Scrollbars>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Sidebar>
  )
}

export default SideSupplierReviews