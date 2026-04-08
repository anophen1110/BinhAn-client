import { Fragment, useEffect, useState } from "react"
import { DropdownItem, DropdownMenu, DropdownToggle, Row, UncontrolledDropdown, Col, Tooltip } from "reactstrap"
import * as Icon from "becoxy-icons"
import PerfectScrollbar from "react-perfect-scrollbar"
import { isUserLoggedIn } from "../../../../utility/Utils"
import api from "@src/infra/api"
import { useConfig } from "@src/redux/po/config/hook"
import { handleGetSystemOption } from "@src/redux/po/config/store"
import { useDispatch } from "react-redux"
import { t } from "i18next"
import { useEmployeeHrm } from "@src/redux/hrm/hooks/employee"
import { checkIsNumber } from "@src/utility/Common"

const AppsDropdown = () => {

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const dispatch = useDispatch()
  const { getConfigOptionApi } = useConfig()
  const [tooltipOpen, setTooltipOpen] = useState(false)
  const [windowSize, setWindowSize] = useState(getWindowSize())
  const [apps, setApps] = useState<any[]>([])

  const [userData, setUserData] = useState<any>(null)
  const { getEmployeeByUserIdApi } = useEmployeeHrm()

  //** ComponentDidMount
  useEffect(() => {
    if (isUserLoggedIn() !== null) {
      const data = localStorage.getItem('userData')
      // @ts-ignore
      setUserData(JSON.parse(data))
    }
  }, [])
  useEffect(() => {
    if (localStorage.getItem('userLogin') === null) {
      const data = localStorage.getItem('userData')
      // @ts-ignore
      const _user = JSON.parse(data)
      getEmployeeByUserIdApi(_user.profile.sub).unwrap().then((rsUser) => {
        localStorage.setItem('userLogin', JSON.stringify(rsUser))
      }).catch((ex) => {
        console.log(ex)
      })
    }
  }, [])

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener("resize", handleWindowResize)
    return () => {
      window.removeEventListener("resize", handleWindowResize)
    }

  }, [])

  useEffect(() => {
    api.configApi.getConfigByCodeApi({ code: "SHORT_LINK_APP" })
      .then(rs => setApps(JSON.parse(rs.value)))
      .catch(ex => console.log(ex))
    getConfigOptionApi({ stateId: '' }).unwrap().then((rs: any) => {
      dispatch(handleGetSystemOption(rs?.map((a: any) => {
        let arr: any[] = []
        try {
          arr = JSON.parse(a?.text ?? '[]')
        } catch {
          arr = []
        }
        a.option = arr?.map((b: any) => {
          if (b?.typeValue === 'bool') {
            b.value = b?.value === 1 || b?.value === '1'
          } else if (b?.typeValue === 'number') {
            b.value = checkIsNumber(b?.value) ? Number(b?.value) : b?.value
          }
          return ({ ...b, value: checkIsNumber(b?.value) ? Number(b?.value) : b?.value, label: t(b.label) })
        })
        return a
      }
      )))
    })
  }, [])

  return (
    <Fragment>
      <UncontrolledDropdown tag='li' className='dropdown-notification nav-item me-25' id='ListApp'>
        <DropdownToggle tag='a' className='nav-link' href='/' onClick={e => e.preventDefault()}>
          <Icon.Grid style={{ width: '20px', height: '20px' }} />
        </DropdownToggle>
        <DropdownMenu className='custom-dropdown icon-dropdown'>
          <PerfectScrollbar options={{ wheelPropagation: false }} style={{ maxHeight: `calc(${windowSize.innerHeight - 150}px)` }}>
            <div className='pt-1 pb-1'>
              {/*<h5 className='ps-75'><strong>Ứng dụng</strong></h5>*/}
              <Row className='gy-25 ps-75 pe-75 m-0'>
                {apps?.map((item, index: number) => {
                  return (
                    <Col key={index} xs={4} sm={4} md={4} lg={4} className='p-0 d-flex- justify-content-center'>
                      <DropdownItem className='ps-0 pe-0 pt-50 pb-50' style={{ borderRadius: '6px' }} tag='div'>
                        <a href={`${item.link}?tenant=${userData.profile.tenant}`} target={"_blank"} className='d-flex flex-column justify-content-center align-items-center'>
                          <img src={item.image} className='' style={{ width: '65px' }} alt='' />
                          <p className='m-0 pt-50'>{item.shortName}</p>
                        </a>

                      </DropdownItem>
                    </Col>
                  )
                })}
              </Row>

            </div>
          </PerfectScrollbar>

        </DropdownMenu>
      </UncontrolledDropdown>
      <Tooltip
        placement='top'
        isOpen={tooltipOpen}
        target='ListApp'
        toggle={() => setTooltipOpen(!tooltipOpen)}
      >
        Ứng dụng !
      </Tooltip>
    </Fragment>
  )
}

export default AppsDropdown
