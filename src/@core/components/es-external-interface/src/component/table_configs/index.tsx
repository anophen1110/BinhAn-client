import React, { Fragment, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { TableConfigsContext } from "./useContext"
import TableTargetSetup from "./table"
import { renderCodeScreen } from "../../func"

interface IFListModal {
  modalAdd: boolean
  modalDetail: boolean
  side: boolean
  modalRead: boolean
}
interface II {
  userAction: any
  userSubject: any
  useAbility: any
  AbilityContext: any
  NotPermission: any
  CanPer: any
  initAbility: any
  getOption: any
  useConfig: any
}
const TableConfigPage = (props: II) => {
  const {userAction, useAbility, AbilityContext, NotPermission, CanPer, getOption, initAbility, useConfig} = props
  const { t } = useTranslation()

  useEffect(() => {
    document.title = t('Table configs')
  }, [])
  
  const ability = useAbility(AbilityContext)
  
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }
  }, [])
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [openModal, setOpenModal] = useState(false)
  const [openModalOrder, setOpenModalOrder] = useState<IFListModal>({ modalAdd: false, modalDetail: false, side: false, modalRead: false})
  const [typeModal, setTypeModal] = useState('')
  const [dataItem, setDataItem] = useState({})
  const [dataView, setDataView] = useState({})
  const [dataRoot, setDataRoot] = useState({})
  const [dataDetail, setDataDetail] = useState([])
  const [dataChildren, setDataChildren] = useState([])
  const [openCollectTops, setOpenCollectTops] = useState([])
  const [criteriaGroup, setCriteriaGroup] = useState([])
  const [dataOpenRoot, setDataOpenRoot] =  useState([])

  const handleModalOrder = (name: string, value: any) => {
    setOpenModalOrder((prevState) => ({
      ...prevState,
      [name]: !value
    }))
  }
  const code = renderCodeScreen()
  
  return (
    <Fragment>
      {ability.can(userAction.OPEN, code) && <TableConfigsContext.Provider value={{
        windowSize,
        //handleModal,
        handleModalOrder,
        openModal, 
        setOpenModal,
        typeModal,
        setTypeModal,
        dataItem,
        setDataItem,
        openModalOrder,
        setOpenModalOrder,
        dataDetail,
        setDataDetail,
        dataChildren,
        setDataChildren,
        openCollectTops,
        setOpenCollectTops,
        criteriaGroup,
        setCriteriaGroup,
        dataOpenRoot,
        setDataOpenRoot,
        dataRoot,
        setDataRoot,
        dataView,
        setDataView
      }}>
        <TableTargetSetup 
          userAction={userAction}
          CanPer={CanPer}
          getOption={getOption}
          initAbility={initAbility}
          useConfig={useConfig}
        />
      </TableConfigsContext.Provider>}

      {ability.cannot(userAction.OPEN, code) && (
        <NotPermission />
      )}
    </Fragment>
  )
  
}
export default TableConfigPage