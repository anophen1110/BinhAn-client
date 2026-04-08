import React, { Fragment, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { OptionConfigsContext } from "./useContext"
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
  useConfig: any
}
const OptionConfigPage = (props: II) => {
  const {userAction, useAbility, AbilityContext, NotPermission, CanPer} = props
  const { t } = useTranslation()
  const ability = useAbility(AbilityContext)
  useEffect(() => {
    document.title = t('Option configs')
  }, [])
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
  const [dataRoot, setDataRoot] = useState({})

  const handleModalOrder = (name: string, value: any) => {
    setOpenModalOrder((prevState) => ({
      ...prevState,
      [name]: !value
    }))
  }
  const code = renderCodeScreen()
  return (
    <Fragment>
      {ability.can(userAction.OPEN, code) && <OptionConfigsContext.Provider value={{
        windowSize,
        handleModalOrder,
        openModal, 
        setOpenModal,
        typeModal,
        setTypeModal,
        dataItem,
        setDataItem,
        openModalOrder,
        setOpenModalOrder,
        dataRoot,
        setDataRoot
      }}>
        <TableTargetSetup 
          CanPer={CanPer}
          userAction={userAction}
        />
      </OptionConfigsContext.Provider>}

      {ability.cannot(userAction.OPEN, code) && (
        <NotPermission />
      )}
    </Fragment>
  )
}

export default OptionConfigPage