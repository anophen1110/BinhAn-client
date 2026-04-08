import React, { Fragment, useEffect, useState } from 'react'
import { Card, CardBody, Col, Input, Row } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Link, useLocation } from 'react-router-dom'
import * as Icon from 'becoxy-icons'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { useDebounce } from '@src/utility/hooks/useDebounce'
import { useSelector } from 'react-redux'

const Table = React.memo(() => {
  const { t } = useTranslation()
  const router = useLocation()
  const store = useSelector((state: any) => state.menu?.dataTreeMenu)
  const _menu = store.length > 0 ? store.find((x: { navLink: string }) => x.navLink === router.pathname).children : null
  const listRp = []
  const listRp_All = []
  for (let i = 0; i < _menu.length; i++) {
    const children = []
    if (_menu[i].children !== undefined) {
      for (let j = 0; j < _menu[i].children.length; j++) {
        const _obj = {
          type: 2,
          link: _menu[i].children[j].url,
          text: _menu[i].children[j].title  
        }
        children.push(_obj)
        listRp_All.push(_obj)
      }
    }
    const obj = {
      type: 2,
      link:_menu[i].url,
      text: _menu[i].title,
      children
    }
    listRp.push(obj)   
  }

  const [searchTerm, setSearchTerm] = useState<any>('')

  const [reportFavourite, setReportFavourite] = useState(JSON.parse(localStorage.getItem('po_reportFavourite') as string) ?? [])

  useEffect(() => {
    localStorage.setItem('po_reportFavourite', JSON.stringify(reportFavourite))
  }, [reportFavourite])

  const keyword = useDebounce(searchTerm, 500)
  // useEffect(() => {
  //   setData(data.filter((a:any) => a.text.toLowerCase().includes(keyword.toLowerCase())))
  // }, [keyword])

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('Report')} />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div>
              <Input
                style={{ width: '300px' }}
                className='mb-1'
                value={!isNullOrUndefined(searchTerm) ? searchTerm : ''}
                onChange={(val: any) => {
                  setSearchTerm(val?.target?.value ?? '')
                }}
                placeholder={t('Search')}
              />
            </div>
            <div className='pt-1'>
              <Row className='gy-1'>
                <Col xs={12} md={12}>
                  <div className='box form-box__border mb-2 pt-2'>
                    <h5 className="m-0 form-box__border--title">{t('Favourite')}</h5>
                    <Row>
                      {reportFavourite.filter((a:any) => a.text.toLowerCase().includes(keyword.toLowerCase())).map((c: any, i: number) => {
                        return <Col xs={12} md={6} key={i}>
                          <div className="d-flex">
                            <Icon.StarFill onClick={() => {
                              setReportFavourite([...reportFavourite.filter((d: any) => !(d.link === c.link))])
                            }} color={'green'} fontSize={20} className='me-50 cursor-pointer' /> 
                            <Link to={c.link} className='d-flex aling-items-center mb-50'>
                              <span>{c.text}</span>
                            </Link>
                          </div>
                        </Col>
                      })}
                    </Row>
                  </div>
                </Col>
                {listRp.map((item: any, ic: number) => <Col xs={12} md={12} key={ic}>
                  <div className='box form-box__border mb-2 pt-2'>
                    <h5 className="m-0 form-box__border--title">{t(item.text)}</h5>
                    <Row>
                      {item.children.filter((a:any) => a.text.toLowerCase().includes(keyword.toLowerCase())).map((c: any, i: number) => {                       
                        return <Col xs={12} md={6} key={i}>
                          <div className="d-flex">
                            <Icon.Star onClick={() => {
                              if (!reportFavourite.find((d: any) => d.link === c.link)) {
                                setReportFavourite([{ ...c, type: 1 }, ...reportFavourite])
                              }
                            }} color={'#cdcdcd'} fontSize={20} className='me-50 cursor-pointer' />
                            <Link to={c.link} className='d-flex aling-items-center mb-50'>
                              <span>{c.text}</span>
                            </Link>
                          </div>
                        </Col>
                      })}
                    </Row>
                  </div>
                </Col>
                )}
              </Row>
            </div>
          </CardBody>
        </Card>
      </div>
    </Fragment>
  )
})

export default Table