import ModalHeader from "@components/modal-header"
import { Fragment, useContext, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { Accordion, Button, Col, Collapse, Form, Modal, ModalBody, Row } from "reactstrap"
import { SupplierReviewsContext } from "../useContext"
import { TextInput } from "@components/input"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { ChevronDown, ChevronUp, Plus, Trash, Trash2 } from "becoxy-icons"
import { useTargetSetupSet } from "../../target-setup/hooks"
import { BeEditTable, IBeColumnTable, ICellChangeProps, ICellClick, ITemplateProps, IToolbarItem } from "be-table-template"
import { SelectBox } from "@components/select"
import withReactContent from "sweetalert2-react-content"
import Swal from 'sweetalert2'
import { useCriteriaGroup } from "../../criteria-group/hook"
import { notificationError } from "@components/notifications"
import { generateUUID, isObjEmpty } from "@src/utility/Utils"
import { connectString } from '@src/utility/context/map-object'
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { getOption } from "@src/utility/stores/getOption"

const ModalReview = () => {
  const { t } = useTranslation()
  const MySwal = withReactContent(Swal)
  const {
    windowSize,
    openModalOrder,
    handleModalOrder,
    dataDetail,
    dataItem,
    setDataDetail,
    dataChildren,
    setDataChildren,
    openCollectTops,
    setOpenCollectTops,
    setCriteriaGroup,
    dataOpenRoot,
    setDataOpenRoot,
    typeModal
  } = useContext(SupplierReviewsContext)
  const {
    getAllApi
  } = useTargetSetupSet()
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  const { getComboBoxApi } = useCriteriaGroup()
  const [listDetailError, setListDetailError] = useState<any>(null)
  const [commandData, setCommandData] = useState<any>({})
  const commandList: any = [{ id: 'DELETE', title: 'xoá', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const [openHand, setHand] = useState(true)
  const [statusEvaluation, setStatusEvaluation] = useState<any>([])
  //const [newLabel, setNewLabel] = useState<any>("")
  const test1 = [
    {
      value: 1,
      label: 'Đạt'
    },
    {
      value: 2,
      label: 'Không đạt'
    }
  ]
  const test2 = [
    {
      value: 1,
      label: 'Có'
    },
    {
      value: 2,
      label: 'Không'
    }
  ]
  const test3 = [
    {
      value: 1,
      label: 'Thang điểm'
    }
  ]
  const dataMethodEvaluete = getOption({name: 'MethodEvaluete'})
  //const 
  const optionEvalueteConnet = [
    {
      value: 0,
      label: 'Bình thường'
    },
    {
      value: 1,
      label: 'Kém'
    },
    {
      value: 2,
      label: 'Tốt'
    }
  ]


  const toggle = (id: any) => {
    const d = openCollectTops.find((x: any) => x === id)
    if (d) {
      setOpenCollectTops(openCollectTops.filter((x: any) => (x !== d)))
    } else {
      setOpenCollectTops((x: any) => [...x, id])
    }
  }
  const toolbarBottomItems: IToolbarItem[] = [
    { id: 'ADD', title: 'Thêm 1 hàng' },
    //{id: 'INSERT_BEFORE', title: 'Insert item before'},
    //{id: 'INSERT_AFTER', title: 'Insert item after'},
    //{id: 'DUPLICATE', title: 'Duplicate'},
    { id: 'DELETE', title: 'Delete all item' }
  ]
  const columndetail: IBeColumnTable[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 20,
      minWidth: 20,
      maxWidth: 20,
      fixedType: 'left'
    },
    {
      field: 'name',
      headerText: "Name target",
      headerTextAlign: 'center',
      fixedType: 'left',
      textAlign: 'left',
      editEnable: typeModal !== 'View',
      width: 150,
      maxWidth: 200,
      minWidth: 200
    },
    {
      field: 'methodEvaluete',
      headerText: "Method evaluate",
      editType: 'select',
      editSelectSettings: {
        options: dataMethodEvaluete,
        fieldKey: 'value',
        inputKey: 'label'
      },
      //fixedType: 'left',
      editEnable: typeModal !== 'View',
      width: 50,
      maxWidth: 50,
      minWidth: 50,
      template: (args: any) => {
        const item: any = dataMethodEvaluete.find((lt: any) => lt.value === args.value)
        return (
          <span>{item?.label}</span>
        )
      }
    },
    {
      field: 'methodEvalueteResult',
      headerText: t('Result of evaluation'),
      editType: 'select',
      //fixedType: 'left',
      editSelectSettings: {
        options: statusEvaluation,
        validateOption: (row: any) => {
          return row.methodEvaluete === 1 ? test1 : row.methodEvaluete === 2 ? test2 : test3
        }
      },
      editEnable: typeModal !== 'View',
      width: 50,
      maxWidth: 50,
      minWidth: 50,
      template: (args: ITemplateProps) => {
        if (args.rowData.methodEvaluete === 1) {
          const item: any = test1.find((lt: any) => lt.value === args.value)
          return (
            <span>{item?.label}</span>
          )
        }
        if (args.rowData.methodEvaluete === 2) {
          const item: any = test2.find((lt: any) => lt.value === args.value)
          return (
            <span>{item?.label}</span>
          )
        }
        if (args.rowData.methodEvaluete === 3) {
          const item: any = test3.find((lt: any) => lt.value === args.value)
          return (
            <span>{item?.label}</span>
          )
        }
      }
    },
    {
      field: 'pointEvaluation',
      headerText: t('pointEvaluation'),
      editType: 'numeric',
      fixedType: 'right',
      textAlign: 'right',
      editEnable: typeModal !== 'View',
      width: 50,
      maxWidth: 50,
      minWidth: 50
    },
    {
      field: 'passingScore',
      headerText: "passingScore",
      editType: 'numeric',
      fixedType: 'right',
      textAlign: 'right',
      editEnable: typeModal !== 'View',
      width: 50,
      maxWidth: 50,
      minWidth: 50
    },
    {
      field: 'maximumScore',
      headerText: "maximumScore",
      editType: 'numeric',
      fixedType: 'right',
      textAlign: 'right',
      editEnable: typeModal !== 'View',
      width: 50,
      maxWidth: 50,
      minWidth: 50
    },

    {
      field: 'command',
      visible: typeModal !== 'View',
      width: 20,
      maxWidth: 20,
      fixedType: 'right',
      textAlign: "center",
      commandItems: commandList,
      minWidth: 20
    }
  ]


  const defaultValues: any = {
    //id: "",
    //code: "",
    name: "",
    evaluationsType: 1,
    formula: "",
    description: ''
  }
  const formSchema = yup.object().shape({
    name: yup
      .string()
      .required(t(`${t("Name")} ${t("isRequired")}`)),
    code: yup
      .string()
      .required(t(`${t("Code")} ${t("isRequired")}`)),
    evalueteConnet: yup
      .number()
      .required(t(`${t("Status")} ${t("isRequired")}`))
      .typeError(`${t('This field cannot be empty')}`),
    description: yup
      .string()
      .max(1000, connectString(t, ["Description", "must less than 1000 characters"]))
      .nullable()
      .typeError(`${t('This field cannot be empty')}`)
  })

  const formSchemaDetail = yup.object().shape({
    name: yup
      .string()
      .required(t(`${t("Name")} ${t("isRequired")}`)),
    methodEvalueteResult: yup
      .string()
      .required(t(`${t("methodEvalueteResult")} ${t("isRequired")}`))
      .typeError(`${t('This field cannot be empty')}`),
    pointEvaluation: yup
      .number()
      .required(t(`${t("pointEvaluation")} ${t("isRequired")}`))
      .max(yup.ref('maximumScore'), `${t('Evaluation score must be less than or equal to the maximum score')}`)
      .typeError(`${t('This field cannot be empty')}`),

    maximumScore: yup.number().typeError(`${t('This field cannot be empty')}`),
    passingScore: yup
      .number()
      .max(yup.ref('maximumScore'), `${t('Passing score should be less than or equal to the maximum score')}`)
      .typeError(`${t('This field cannot be empty')}`)
  })

  const {
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<any>({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(formSchema)
  })
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {
          typeModal !== 'View' && <Button
            color="primary"
            className="update-btn update-todo-item me-1"
          >
            {t("Save")}
          </Button>
        }

        <Button color="secondary" outline onClick={() => {
          setHand(true)
          handleModalOrder('modalDetail', openModalOrder.modalDetail)
        }}
        >
          {t("Close")}
        </Button>
      </Fragment>
    )
  }
  const HandelDelete = (items: any, id: string) => {
    function deletes(category: any) {
      if (category.guid === id || category.id === id) {
        return null
      }
      if (category.children && category.children.length > 0) {
        const updatedChildren = category.children.map((child: any) => deletes(child))
        category.children = updatedChildren.filter((child: any) => child !== null)
      }

      return category
    }

    const updatedItems = items.map((item: any) => ({ ...item, items: item.items.map((i: any) => (deletes(i))) }))

    return updatedItems
  }

  useEffect(() => {
    if (commandData.id === 'DELETE') {
      if (commandData.rowData.id || commandData.rowData.guid) {
        const id = (commandData.rowData.id || commandData.rowData.guid)
        const i = HandelDelete(dataChildren, id)
        setDataChildren([...i])
      }
    }

  }, [commandData])
  const loadData = () => {
    getAllApi().unwrap().then((rs: any) => {
      setDataChildren(rs)
      const data = rs.flatMap((x: any) => x.items.map((i: any) => (i.id)))
      setOpenCollectTops(data)
      setDataOpenRoot(data)
    }).catch(() => {
      notificationError(`${t("getDataError")}`)
    })
  }

  const handleFormOpened = () => {
    const item = dataDetail.find((x: any) => x.code?.trim() === dataItem.code?.trim())
    if (item?.dataEvaluete && item?.dataEvaluete?.length > 0) {
      setDataChildren(item?.dataEvaluete)
      const data = item?.dataEvaluete.flatMap((x: any) => x.items.map((i: any) => (i.id)))
      setOpenCollectTops(data)
      setDataOpenRoot(data)
    } else {
      loadData()
    }
    getComboBoxApi().unwrap().then((rs: any) => {
      setCriteriaGroup(rs)
    }).catch(ex => console.log(ex))

    if (!isObjEmpty(item)) {
      Object.entries(item).forEach(
        ([name, value]: any) => {
          setValue(name, value)
        }
      )
    }
  }

  const handleFormClosed = () => {
    setDataChildren([])
    reset()
    setDataOpenRoot([])
    setOpenCollectTops([])
  }


  const onCellClick = (args: ICellClick) => {
    if (args.field === 'methodEvalueteResult' && args.rowData.methodEvaluete === 1) {
      setStatusEvaluation([
        {
          value: 1,
          label: 'Đạt'
        },
        {
          value: 2,
          label: 'Không đạt'
        }
      ])
    }
    if (args.field === 'methodEvalueteResult' && args.rowData.methodEvaluete === 2) {
      setStatusEvaluation([
        {
          value: 1,
          label: 'Có'
        },
        {
          value: 2,
          label: 'Không'
        }
      ])
    }
    if (args.field === 'methodEvalueteResult' && args.rowData.methodEvaluete === 3) {
      setStatusEvaluation([
        {
          value: 1,
          label: 'Thang điểm'
        }
      ])
    }
  }
  const TargetEvaluete = (item: any) => {
    let count = 0
    let countRuf = 0
    function formula(category: any) {
      count += 1
      countRuf += (category?.methodEvalueteResult ? 1 : 0)
      if (category.children && category.children.length > 0) {
        category.children.map((child: any) => formula(child))
      }
    }
    item?.map((x: any) => formula(x))
    return { count, countRuf }
  }

  const TargetEvaluetePoint = (item: any) => {
    let count = 0
    let countRuf = 0
    function formula(category: any) {
      count += (category.pointEvaluation | 0)
      countRuf += (category.maximumScore | 0)
      if (category.children && category.children.length > 0) {
        category.children.map((child: any) => formula(child))
      }
    }
    item?.map((x: any) => formula(x))
    return { count, countRuf }
  }

  const TargetEvalueteTotal = (item: any) => {
    let count = 0
    let countRuf = 0
    function formula(category: any) {

      count += (category.pointEvaluation | 0)
      countRuf += (category.maximumScore | 0)
      if (category.children && category.children.length > 0) {
        category.children.map((child: any) => formula(child))
      }
    }
    item?.map((x: any) => x?.items?.map((i: any) => i?.children?.map((i: any) => formula(i))))
    return { count, countRuf }
  }
  
  const onSubmit = (data: any) => {    
    if (listDetailError) {
      let count: number = 0
      let listError: any[] = []
      dataChildren.forEach((x: any) => {
        x.items.forEach((i: any) => {
          const { id, name } = i
          const errorKey = `${x.id}-${id}`
          const errors = listDetailError[errorKey]
          if (errors) {
            errors.forEach((e: any) => {
              const { index, maximumScore, methodEvalueteResult, passingScore, pointEvaluation } = e
              if (maximumScore || methodEvalueteResult || passingScore || pointEvaluation) {
                if (count === 0) {
                  const el = document.getElementById(id)
                  if (el) {
                    el.scrollIntoView()
                  }
                }
                count++
                listError = [...listError, `Nhóm tiêu chí [${name}] dòng ${index + 1}: tên tiêu chí/kết quả đánh giá/điểm đánh giá không được để trống!!`]
              }
            })
          }
        })
      })
      if (listError.length > 0) {
        return listError.reverse().forEach((a:any) => notificationError(a))
      }
    }

    const item = {
      ...data,
      dataEvaluete: dataChildren,
      totalPoint: `${TargetEvalueteTotal(dataChildren).count}/${TargetEvalueteTotal(dataChildren).countRuf}`
    }
    const updatedDataDetail = dataDetail.map((existingItem: any) => {
      if (existingItem.code === item.code) {        
        return {
          ...existingItem,
          dataEvaluete: dataChildren,
          ...item
        }
      }        
      return existingItem
    })
    if (!updatedDataDetail.some((existingItem: any) => existingItem.code === item.code)) {
      updatedDataDetail.push(item)
    }
    setDataDetail(updatedDataDetail)
    handleModalOrder('modalDetail', openModalOrder.modalDetail)
  }
  // const toggleFormDropdown = (id: string) => {
  //   const data = dataChildren.flatMap((x : any) => ({...x, items : x.items.map((x: any) => ({...x, editLabel: x.id === id && !x.editLabel }))}))
  //   setDataChildren(data)
  // }

  const handDelete = (id: string, idP: number) => {
    MySwal.fire({
      title: t('Confirm'),
      text: t('confirmDeleteText'),
      // icon: 'warning',
      allowOutsideClick: false,
      showCancelButton: true,
      confirmButtonText: t('Delete'),
      cancelButtonText: t('Cancel'),
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-danger ms-1'
      },
      buttonsStyling: false
    }).then(async (result) => {
      if (result.value) {
        const data = dataChildren.flatMap((x: any) => ({ ...x, items: x.items.filter((x: any) => x.id !== id) }))
        setDataChildren(data)
        //xóa cảnh báo lỗi
        delete listDetailError[`${idP}-${id}`]
        setListDetailError(listDetailError)
      } else if (result.dismiss === MySwal.DismissReason.cancel) {
      }
    })

  }
  const handCollectTops = () => {
    if (openHand) {
      setOpenCollectTops([])
    } else {
      setOpenCollectTops(dataOpenRoot)
    }
    setHand(!openHand)

  }
  const handError = (e: any, id: number, idP: number) => {
    setListDetailError((x: any) => ({ ...x, [`${idP}-${id}`]: e }))
  }

  const listTargetSetup = (item: any, idP: number) => {
    return (
      <div key={item.id} id={item.id}>
        <div style={{ borderBottom: '1px solid #CCCCCC' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            padding: '14px 14px 0px 14px'
          }}
          >
            <div className="d-flex" style={{ width: '50%' }}>
              <span onClick={() => toggle(item.id)}>{openCollectTops.find((x: any) => (x === item.id)) ? <ChevronDown fontSize={17} style={{ margin: '0px 10px 7px 0px' }} color={item.editLabel ? "#eb4619" : ""} /> : <ChevronUp fontSize={17} style={{ margin: '0px 10px 7px 0px' }} color={item.editLabel ? "#eb4619" : ""} />} </span>
              <h6 ><span>{item?.name}</span>
                {typeModal !== 'View' ? <Trash fontSize={17} className="cursor-pointer" style={{ marginLeft: 8 }} color={"#eb4619"} onClick={() => handDelete(item.id, idP)} /> : <></>}
              </h6>
            </div>

            <div style={{ display: 'flex', border: '1px solid black', padding: '6px 0px 6px 0px', width: '50%', justifyContent: 'space-around' }}>
              <div>
                <span style={{ borderRight: '1px solid black', padding: '0px 2rem', fontSize: 12, fontWeight: 'bold' }}>Tiêu chí đã đánh giá: <span style={{ color: '#04a9c4' }}>{TargetEvaluete(item?.children).countRuf || 0}/{TargetEvaluete(item?.children).count || 0}</span></span>
                <span style={{ padding: '0px 2rem', fontSize: 13, fontWeight: 'bold' }}>Tổng điểm tiêu chí: <span style={{ color: '#04a9c4' }}>{TargetEvaluetePoint(item?.children).count || 0}/{TargetEvaluetePoint(item?.children).countRuf || 0}</span></span>
              </div>
            </div>
          </div>
          <Collapse isOpen={!isNullOrUndefined(openCollectTops.find((x: any) => (x === item.id))) || false}>
            <div className="card-body">
              <Row>
                <Col lg={12} md={12} xs={12}>
                  <BeEditTable
                    key={item.id}
                    onCellClick={onCellClick}
                    //expandColumn={1}
                    t={t}
                    columns={columndetail}
                    dataSource={item?.children}
                    showBottomToolbar={typeModal !== 'View'}
                    showTopToolbar={false}
                    commandClick={setCommandData}
                    gridLines={'Both'}
                    toolbarBottomItems={toolbarBottomItems}
                    format={{
                      decimalSeparator: config.decimalSeparatorDisplay,
                      thousandSeparator: config.thousandSeparatorDisplay
                    }}
                    // commandSettings={{
                    //   client: false
                    // }}
                    defaultValue={{
                      id: generateUUID(),
                      name: '',
                      methodEvaluete: 1,
                      pointEvaluation: 0,
                      maximumScore: 0,
                      passingScore: 0,
                      description: '',
                      status: 1
                    }}
                    dataSourceChange={(e: any) => {
                      setDataChildren((prevArr: any) => {
                        const newArr = prevArr.map((i: any) => {
                          const updatedItems = i.items.map((x: any) => {
                            if (x.id === item.id) {
                              const it = e.newData.map((y: any) => {
                                if (y.pointEvaluation >= y.passingScore && y.pointEvaluation <= y.maximumScore) {
                                  return ({ ...y, methodEvalueteResult: 1 })
                                }
                                return ({ ...y, methodEvalueteResult: 0 })
                              })
                              return { ...x, children: it }
                            }
                            return x
                          })
                          return { ...i, items: updatedItems }
                        })
                        return newArr
                      })
                    }}
                    getErrors={(e: any) => {                      
                      handError(e, item.id, idP)
                    }}
                    onCellChange={(e: ICellChangeProps, handleCallback: any) => {
                      const { indexRow, field, rowData } = e
                      // const item = {...e.rowData}
                      if (field === 'pointEvaluation' || field === 'passingScore' || field === 'maximumScore') {                        
                        rowData.methodEvalueteResult = rowData.pointEvaluation >= rowData.passingScore && rowData.pointEvaluation <= rowData.maximumScore ? 1 : 2
                      }
                      handleCallback(rowData, indexRow)
                      // switch (field) {
                      // case 'pointEvaluation': 
                      // case 'passingScore': 
                      // case 'maximumScore': 
                      //   const c = (e.rowData.pointEvaluation >= e.rowData.passingScore && e.rowData.pointEvaluation <= e.rowData.maximumScore) ? 1 : 2
                      //   const rs = {
                      //     ...item,
                      //     methodEvalueteResult: c
                      //   }
                      //   handleCallback(rs, indexRow)
                      //   break
                      // default: 
                      // }

                      // if (e.rowData?.methodEvaluete === 1) {
                      //   const c = (e.rowData.pointEvaluation >= e.rowData.passingScore && e.rowData.pointEvaluation <= e.rowData.maximumScore) ? 1 : 0
                      //   item = {...item, methodEvalueteResult: c}
                      // }

                      // if (e.rowData?.methodEvaluete === 2) {
                      //   const c = (e.rowData.pointEvaluation >= e.rowData.passingScore && e.rowData.pointEvaluation <= e.rowData.maximumScore) ? 1 : 0
                      //   item = {...item, methodEvalueteResult: c}
                      // }

                      // handleCallback(item, indexRow)

                    }}
                    validate={formSchemaDetail}
                  />
                </Col>
              </Row>
            </div>
          </Collapse>
        </div>

      </div>
    )
  }

  return (
    <Modal
      isOpen={openModalOrder.modalDetail}
      toggle={() => handleModalOrder('modalDetail', openModalOrder.modalDetail)}
      className='modal-dialog-centered modal-xl'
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
        <ModalHeader typeModal={typeModal} handleModal={() => handleModalOrder('modalDetail', openModalOrder.modalDetail)} title='Supplier reviews' />
        <div
          style={{ maxHeight: windowSize.innerHeight - 175, overflow: 'auto' }}
        >
          <ModalBody>
            <Row>
              <Col lg={10} md={12} xs={12}  >
                <div style={{ maxHeight: windowSize.innerHeight - 200, overflow: 'auto' }}>
                  <div style={{ paddingTop: '1rem' }}>
                    <section >
                      <div className="box form-box__border mb-2">
                        <h5 className="m-0 form-box__border--title">
                          {t("Thông tin chung")}
                        </h5>
                        <Row className="gy-1 mb-1">
                          <Col lg={6} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name="code"
                              required={true}
                              label={t("Mã NCC")}
                              labelSize="label-medium"
                              errors={errors.name}
                              disabled={true}
                            //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                            />
                          </Col>
                          <Col lg={6} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name="name"
                              required={true}
                              label={t("Tên NCC")}
                              labelSize="label-medium"
                              errors={errors.name}
                              disabled={true}
                            //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                            />
                          </Col>
                          <Col lg={6} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name="taxCode"
                              label={t("Mã số thuế")}
                              labelSize="label-medium"
                              errors={errors.taxCode}
                              disabled={true}
                            //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                            />
                          </Col>
                          <Col lg={6} md={12} xs={12}>
                            <TextInput
                              control={control}
                              name="email"
                              label={t("Email")}
                              labelSize="label-medium"
                              errors={errors.email}
                              disabled={true}
                            //callback={(e: any) => typeModal !== "Edit" && nameToCode(e)}
                            />
                          </Col>
                        </Row>
                      </div>
                      <section style={{ margin: '0px 10px 20px 0px' }}>
                        <div className="d-flex justify-content-end"  >
                          <span style={{ cursor: 'pointer', color: '#eb4619' }} onClick={() => handCollectTops()}>{openHand ? 'Thu ngọn bảng' : 'Mở rộng bảng'} </span>
                        </div>

                      </section>
                    </section>
                    {
                      dataChildren.flatMap((x: any, i: number) => (
                        <section key={i}>
                          <div className="box form-box__border mb-3">
                            <h5 className="m-0 form-box__border--title">
                              {x.name}
                            </h5>
                            <Row className="gy-1 mb-1">
                              <section >
                                <div >
                                  <Accordion open={openCollectTops} {...{
                                    toggle: (accordionItem: any) => toggle(accordionItem)
                                  }}>
                                    {/* { x.items.flatMap((it: any) => (
                                      listTargetSetup(it, x.id)
                                    )) } */}
                                    {x.items.flatMap((it: any) => (
                                      listTargetSetup(it, x.id)
                                    ))}
                                  </Accordion>
                                </div>
                              </section>
                            </Row>
                          </div>
                        </section>
                      ))
                    }
                  </div>

                </div>
              </Col>
              <Col lg={2} md={12} xs={12}>
                <section style={{ paddingTop: '1rem' }}>
                  <div className="box form-box__border mb-4">
                    <h5 className=" form-box__border--title">
                      {t("Kết quả đánh giá")}
                    </h5>
                    <Row className="gy-1 mb-1" style={{ marginTop: '10px' }}>
                      <Col lg={12} md={12} xs={12}>
                        <div className="box form-box__border" style={{ backgroundColor: '#eefcff' }}>
                          <p className="m-0" style={{
                            position: 'absolute',
                            top: '-10px',
                            backgroundColor: '#ffffff',
                            padding: '0px 5px ',
                            left: '50%',
                            transform: 'translateX(-50%)'
                          }}>
                            {t("Tổng điểm")}
                          </p>
                          <h4 className="text-center m-1" style={{ paddingTop: '10px' }}> <span style={{ color: '#04a9c4' }}>{TargetEvalueteTotal(dataChildren).count}/{TargetEvalueteTotal(dataChildren).countRuf}</span></h4>
                        </div>
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <SelectBox
                          name="evalueteConnet"
                          placeholder="Chọn"
                          control={control}
                          options={optionEvalueteConnet}
                          required={true}
                          label={t("Status")}
                          labelSize='label-medium'
                          errors={errors.evalueteConnet}
                          inLine={false}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                      <Col lg={12} md={12} xs={12}>
                        <TextInput
                          control={control}
                          name="description"
                          required={false}
                          label={t("Nội dung đánh giá")}
                          labelSize="label-medium"
                          errors={errors.description}
                          inLine={false}
                          type="textarea"
                          row={10}
                          disabled={typeModal === 'View'}
                        />
                      </Col>
                    </Row>
                  </div>
                </section>
              </Col>
            </Row>
          </ModalBody>
          {/* </Scrollbars> */}
        </div>
        {
          typeModal !== 'View' ? <>
            <div style={{ position: "absolute", bottom: 14, right: 5 }}>
              {renderFooterButtons()}
            </div>
            <div
              className="d-flex justify-content-center p-1"
              style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
            >
              <Button color="primary" className="update-btn update-todo-item" outline style={{ display: "flex", gap: 5 }} onClick={() => handleModalOrder('side', openModalOrder.side)}>
                <Plus fontSize={14} />
                {t('Thêm tiêu chí đánh giá')}
              </Button>
            </div>
          </> : <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
          >
            {renderFooterButtons()}
          </div>
        }

      </Form>
    </Modal>

  )
}

export default ModalReview