import { Fragment, useEffect, useState } from 'react'
import { Button, Card, CardBody, Col, Input, Row } from 'reactstrap'
import { checkTemplate, headerTemplate } from '@src/utility/Common'
import Select from 'react-select'
import { useTranslation } from 'react-i18next'
import GridTableTemplate from '@components/grid-table-template'
import { generateUUID } from '@src/utility/Utils'
import { IRowInfo } from '@src/domain/models/ITableGrid'
import initAbility from '@src/configs/acl/initialAbility'
import { userAction, userSubject } from '@src/configs/acl/ability'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'

const TabGroupEmployee = (props: any) => {
  const { t } = useTranslation()
  const [commandData, setCommandData] = useState<IRowInfo>({})

  const [group, setGroup] = useState<any>('')
  const [isLeaderState, setIsLeader] = useState<any>(false)
  const [optionGroup, setOptionGroup] = useState<any>([])

  const idTable = 'group'
  const {
    windowSize,
    typeModal,
    dataTableDetail,
    setDataTableDetail,
    // dataDeleteDetail,
    setDataDeleteDetail,
    listEmployeeGroup
  } = props

  useEffect(() => {
    const news = listEmployeeGroup?.filter((x: any) => !dataTableDetail.some((y: any) => y.groupEmployeeId === x.value))
    setOptionGroup(news)
  }, [dataTableDetail])

  const cmd: any = [initAbility.can(userAction.DELETE, userSubject.EmployeePurchase) && { type: 'Delete', buttonOption: { cssClass: 'e-flat', iconCss: 'e-delete e-icons' }, title: t('Delete') }].filter(Boolean)
  
  const ColumnsDetail: IGridColumns[] = [
    {
      isPrimaryKey: true,
      field: 'id',
      headerText: "Id",
      clipMode: "EllipsisWithTooltip",
      visible: false,
      width: 150,
      headerTemplate
    },
    {
      isPrimaryKey: true,
      field: 'groupEmployeeId',
      clipMode: "EllipsisWithTooltip",
      headerText: "groupId",
      visible: false,
      width: 150,
      headerTemplate
    },
    {
      isPrimaryKey: true,
      field: 'groupEmployeeName',
      clipMode: "EllipsisWithTooltip",
      headerText: "groupName",
      visible: true,
      width: 250,
      minWidth: 100,
      maxWidth: 450, 
      headerTemplate
    },
    {
      field: 'isLeader',
      headerText: "IsLeader",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 100, 
      textAlign: 'center',
      headerTemplate,
      template: checkTemplate
    },
    {
      headerText: "",
      visible: true,
      textAlign: "center",
      width: "8%",
      commands: cmd
    }
  ]

  const ColumnsView: any = [
    {
      field: 'groupEmployeeName',
      clipMode: "EllipsisWithTooltip",
      headerText: "groupName",
      visible: true,
      width: 250,
      headerTemplate
    },
    {
      field: 'isLeader',
      headerText: "IsLeader",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 100, 
      textAlign: 'center',
      headerTemplate,
      template: checkTemplate
    }
  ]

  useEffect(() => {
    if (commandData.type === "Delete") {
      if (commandData?.data?.id) {
        const news = dataTableDetail.filter((x: any) => x.groupEmployeeId !== commandData.data.groupEmployeeId)
        setDataTableDetail(news)
        setDataDeleteDetail((old: any) => [...old, { id: commandData.data.id }])
      }
    }
  }, [commandData])

  const Add = () => {
    if (group.value) {
      const obj = {
        groupEmployeeId: group.value,
        groupEmployeeName: group.label,
        isLeader: isLeaderState,
        id:generateUUID()
      }
      setGroup('')
      setIsLeader(false)
      setDataTableDetail((old: any) => [...old, obj])
    }  
  }

  return (
    <Fragment>
      <div style={{ maxHeight: `${windowSize.innerHeight - 250}px`, overflow: 'auto' }}>
        {typeModal !== 'View' && <div className='table-toolbar'>
          <Card className='table-bar bar__action'>
            <CardBody>
              <Row className="">

                <Col md={6} xs={12}>
                  <Select
                    form='type'
                    value={group}
                    onChange={(val: any) => setGroup(val)}
                    placeholder={t('SelectEmployeeGroup')}
                    classNamePrefix='select'
                    className='react-select'
                    menuPosition="fixed"
                    options={optionGroup}
                  />
                </Col>
                <Col md={4} xs={12}>
                  <Input
                    type='checkbox'
                    checked={isLeaderState}
                    onChange={(e: any) => setIsLeader(e.target.checked)}
                  />
                  <span className='ms-1'>
                    {t('IsLeader')}
                  </span>
                </Col>


                <Col md={2} xs={12} className='d-flex justify-content-end'>
                  <Button color="primary" className='me-1 d-flex' onClick={Add}>
                    {t('Add')}
                  </Button>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </div>}

        <div className='mb-1 table-edit'>
          <GridTableTemplate
            resource={idTable}
            idTable={idTable}
            height={'auto'}
            // style={{ maxHeight: `${windowSize.innerHeight - 300}px`, overflow: 'auto' }}
            dataTable={dataTableDetail}
            columns={typeModal !== 'View' ? ColumnsDetail : ColumnsView}
            showContextMenu={typeModal !== 'View'}
            allowPaging={false}
            allowResizing
            setCommandData={setCommandData}
          />
        </div>     
      </div>      
    </Fragment>
  )
}

export default TabGroupEmployee