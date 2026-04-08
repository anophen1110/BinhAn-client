import { GridComponent, ColumnsDirective, ColumnDirective, Selection, RowDD, Inject, Sort, Toolbar, Filter, Edit} from '@syncfusion/ej2-react-grids'
import { Button,  Modal, ModalBody } from 'reactstrap'
import ModalHeader from '@components/modal-header'
import Scrollbars from 'react-custom-scrollbars'
import { Dispatch, Fragment, SetStateAction, useRef } from 'react'
import { sizeTemplate } from '@src/utility/Common'
import { useTranslation } from 'react-i18next'

interface IFDataProps {
    typeModal: any
    setTypeModal: Dispatch<SetStateAction<string>>
    data: any[]
    setData:any
    windowSize: any
  }

const ModalSortComponent = (props: IFDataProps) => {
  const gird = useRef<GridComponent>(null)
  const { t } = useTranslation()
  const {typeModal, setTypeModal, data, setData, windowSize } = props

  const handleCancel = () => {
    setTypeModal("")
  }

  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="secondary" onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  const sort = (type:number) => {
    let newDataSort: any
    if (type === 1) {
      newDataSort = [...data].sort((a:any, b:any) => a.size - b.size)
    } else  if (type === 0) {
      newDataSort = [...data].sort((a:any, b:any) => b.size - a.size)
    } else  if (type === 2) {
      newDataSort = [...data].sort((a:any, b:any) => a.title.localeCompare(b.title))
    } else  if (type === 3) {
      newDataSort = [...data].sort((a:any, b:any) => b.title.localeCompare(a.title))
    }
    setData(newDataSort)
  } 

  return (
    <Modal
      isOpen={typeModal === 'Sort'}
      toggle={handleCancel}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      key={'a'}
      keyboard={false}
      backdrop='static'
    >
      <ModalHeader 
        handleModal={handleCancel}
        title={t('Sort')}
        typeModal='Sidebar'
      />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMin={180}
        autoHeightMax={windowSize?.innerHeight - 180}>
        <ModalBody>
          <div className="control-pane">
            <div className="control-section">
              <div className='d-flex justify-content-start w-100 mb-2'>
                <div className='bar__action-right d-flex'>
                  <Button color='primary'  className='ms-1 d-flex rounded' onClick={() => sort(1)} outline>
                    {t('Size increases')}
                  </Button>
                  <Button color='primary' className='ms-1 d-flex rounded' onClick={() => sort(0)} outline>
                    {t('Size Descending')}
                  </Button>
                  <Button color='primary' className='ms-1 d-flex rounded' onClick={() => sort(2)} outline>
                    {`${t('Sort')} ${'(A-Z)'}`}
                  </Button>
                  <Button color='primary' className='ms-1 d-flex rounded' onClick={() => sort(3)} outline>
                    {`${t('Sort')} ${'(Z-A)'}`}
                  </Button>
                </div>
              </div>
              <GridComponent
                ref={gird}
                dataSource={data}
                allowRowDragAndDrop={true}
                selectionSettings={{ type: 'Multiple' }}
                gridLines='Both'
              >
                <ColumnsDirective>
                  <ColumnDirective
                    field="title"
                    isPrimaryKey={true}
                    headerText={t("Title")}
                    clipMode='EllipsisWithTooltip'
                    width="120"
                  />
                  <ColumnDirective
                    field="name"
                    headerText={t("File name")}
                    width="150"
                  />
                  <ColumnDirective
                    field="size"
                    headerText={t("Size")}
                    width="100"
                    textAlign="Left"
                    template={sizeTemplate}
                  />
                </ColumnsDirective>
                <Inject
                  services={[RowDD, Selection,  Sort, Toolbar, Filter, Edit]}
                />
              </GridComponent>
            </div>
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1 mt-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {renderFooterButtons()}
      </div>
    </Modal >
  )
}
export default ModalSortComponent
