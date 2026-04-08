// ** React Imports
import { Fragment, useContext, useEffect, useRef, useState } from 'react'

import { Modal, ModalBody, Button, Form} from 'reactstrap'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Selection,
  RowDD,
  Inject,
  CommandColumn
} from '@syncfusion/ej2-react-grids'
import { IContext, TargetSetupContext } from '../useContext'
import ModalHeader from '@components/modal-header'
import { useTargetSetupSet } from '../hooks'
import { isObjEmpty } from '@src/utility/Utils'

const ModalOrderComponent = () => {
  // ** Props
  const { t } = useTranslation()
  
  const {typeModal, handleModalOrder, openModalOrder, windowSize, dataItem, setDataItem} = useContext<IContext>(TargetSetupContext)
  // ** Function to run when sidebar opens
  const gird = useRef<GridComponent>(null)
  const [optionOrgData, setOptionOrgData] = useState([])

  const {
    checkInit,
    sortApi,
    getByParentIdApi
  } = useTargetSetupSet()
  
  useEffect(() => {    
    if (checkInit && !isObjEmpty(dataItem)) {
      dataToRender()
    }
  }, [checkInit])

  const dataToRender = () => {
    getByParentIdApi({id: dataItem})
      .unwrap()
      .then(rs => {
        setOptionOrgData(rs)
      }).catch((ex) => {
        console.log(ex)
      })
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setDataItem({})
  }
  const handleFormOpened = () => {
    dataToRender()
  }
  
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="secondary" onClick={handleModalOrder} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  const rowDrop = () => {
    setTimeout(() => {
      const data  : any = gird.current?.currentViewData.map((x: any, i) => ({id: x.id, sortOrder: i + 1}))    
      sortApi({listGuid: data})
        .unwrap()
        .then()
        .catch(ex => console.log(ex))
    }, 100)
  }


  const commands: any = [
    {  id: 'MOVEUP', buttonOption: { cssClass: 'e-flat', iconCss: 'e-chevron-up-fill-4 e-icons' }, title: 'Up'},
    {  id: 'MOVEDOWN', buttonOption: { cssClass: 'e-flat', iconCss: 'e-chevron-down-fill-4 e-icons' }, title: 'Down'}
  ]

  const rowDataBound = (e: any) => {
    const lastBtn = e.data.sortOrder === optionOrgData.length ? "lastBtn" : ""
    const firstBtn = e.data.sortOrder === 1 ? "firstBtn" : ""

    if (firstBtn) {
      e.row.querySelector("button[title='Up']").ej2_instances[0].cssClass = "e-disabled e-flat"
    }

    if (lastBtn) {
      e.row.querySelector("button[title='Down']").ej2_instances[0].cssClass = "e-disabled e-flat"
    }


  }

  const commandClick = (args: any) => {
    const sortOrder = args.rowData.sortOrder
    if (gird?.current) {
      if (args.commandColumn.id === 'MOVEUP' && sortOrder !== 1) {
        gird.current.reorderRows([sortOrder - 1], sortOrder - 2)
        rowDrop()
      }
      if (args.commandColumn.id === 'MOVEDOWN') {
        gird.current.reorderRows([sortOrder - 1], sortOrder)
        rowDrop()
      }
    }
  }

  return (
    <Modal
      isOpen={openModalOrder}
      toggle={handleModalOrder}
      className='modal-dialog modal-lg'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalClosed}
      backdrop="static"
    >
      <Form id='form-modal-globalzone' className='todo-modal'>
        {/* dong form */}
        <ModalHeader typeModal={typeModal} handleModal={handleModalOrder} title='Target setup'>
        </ModalHeader>
        <Scrollbars autoHide 
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div className='control-pane'>
              <div className='control-section'>
                <GridComponent
                  dataSource={optionOrgData}
                  ref= {gird}
                  height={windowSize.innerHeight - 400}
                  allowRowDragAndDrop={true}
                  commandClick={commandClick}
                  rowDataBound={rowDataBound}
                  rowDrop={rowDrop}
                >
                  <ColumnsDirective>
                    {/* <ColumnDirective field='code' headerText='Mã tổ chức' width='100'/> */}
                    <ColumnDirective field='name' headerText={t('Name target')} width='150'/>
                    <ColumnDirective headerText='Sắp xếp' width='120' commands={commands}/>
                  </ColumnsDirective>
                  <Inject services={[RowDD, Selection, CommandColumn]} />
                </GridComponent>
              </div>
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
    </Modal >
  )
}

export default ModalOrderComponent
