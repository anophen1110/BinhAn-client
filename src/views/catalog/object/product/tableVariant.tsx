import { Fragment, useState, useEffect, useContext } from 'react'
import GridTableTemplate from "@components/grid-table-template-2"
import { Button, Modal, ModalBody } from "reactstrap"
import { useTranslation } from 'react-i18next'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { ProductContext } from './useContext'
import { headerColumnsVariant } from './columns'
import Scrollbars from 'react-custom-scrollbars-2'
import ModalHeader from '@components/modal-header'
import TableProductAttr from './components/table-product-attribute' 
import { canContextMenuVariant } from './contextMenu' 
import {IRowSelected} from "@src/domain/models/ITableGrid"
import { useProduct } from '@src/redux/pim/hook/product'

const MySwal = withReactContent(Swal)

const TableVariant = () => {
  const { dataItem, windowSize, setDataItem, openModalVariant, handleModalVariant } = useContext(ProductContext)
  const { t } = useTranslation()
  const { getProductPagingApi, checkInit } = useProduct()

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState(0)

  useEffect(() => {
    if (openModalVariant === true) {
      dataToRender()
    }
  }, [currentPage, pageSize, openModalVariant, checkInit])

  const dataToRender = () => {
    if (dataItem?.id) {
      const queryParma = [
        { key: "parentId", ope: "==", value: dataItem?.id, predicate: "" },
        { key: "deleted", ope: "==", value: false, predicate: ";" }
      ]
      const rs = queryParma.map((x: any) => `${x.key}${x.ope}${x.value}`).join(';')
      getProductPagingApi({
        Filter: rs,
        Order: 'createdDate;desc',
        PageNumber: currentPage,
        PageSize: pageSize,
        Keyword: ''
      })
        .unwrap()
        .then((rs) => {
          if (rs?.items) {
            setTimeout(() => {
              setData(rs?.items?.map((a: any) => ({ ...a, attr: JSON.parse(a.attributesJson) })))
            }, 100)
            setTotalItem(rs.totalCount)
          }
        })
        .catch((ex) => {
          console.log(ex)
        })
    }
  }


  const rowSelected = (args: IRowSelected): void => {
    if (args.rowData) {

    }
  }
  
  const handleModalOpened = () => {
    
  }

  const handleModalClosed = () => {
    setDataItem({})
  }

  return (
    <Modal
      isOpen={openModalVariant}
      toggle={handleModalVariant}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
    >
      <ModalHeader handleModal={handleModalVariant} typeModal={'View'} title='Product variant' />
      <ModalBody>
        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <Fragment>
            <div className='react-dataTable m-2'>
              <TableProductAttr />
            </div>
            <div className='react-dataTable m-2 p-50 b-1'>
              <GridTableTemplate
                idTable={'tableVariant'}
                dataTable={data}
                columns={headerColumnsVariant}
                showPagination={true}
                setCurrentPage={setCurrentPage}
                pageSize={pageSize}
                setPageSize={setPageSize}
                totalItem={totalItem}
                showContextMenu={false}
                contextMenuItems={canContextMenuVariant}
                allowPaging={true}
                rowSelected={rowSelected}
              />
            </div>
          </Fragment >
        </Scrollbars>
      </ModalBody>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        <Fragment>
          <Button color='secondary' onClick={handleModalVariant} outline>
            {t('Close')}
          </Button>
        </Fragment>
      </div>
    </Modal>
  )
}
export default TableVariant