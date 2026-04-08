import { Button, Card, CardBody } from "reactstrap"
import { IHeaderToolbar } from "../../interface"
import * as Icon from "becoxy-icons"
import React from 'react'
import BreadCrumbsNotLink from "../../libs/breadcrumbs-not-link"
/**  
 * Dùng để xây dựng thanh header phía trên bảng
 * @param breadCrumb là các tham số của thành liên kết
 * @param buttons là các nút chức năng bên phải
 * @param CanPer là hàm kiểm tra quyền
 * @param t là hàm dịch ngôn ngữ
*/
export const HeaderExternalInterface = (props: IHeaderToolbar) => {
  const { buttons, breadCrumb, CanPer, t } = props
  return <div className="table-toolbar">
    <Card className="table-bar bar__action">
      <CardBody>
        <div className='d-flex justify-content-between align-items-center w-100'>
          <div className='bar__action-left'>
            <BreadCrumbsNotLink breadCrumbTitle={breadCrumb.breadCrumbTitle} breadCrumbActive={t(breadCrumb.breadCrumbActive)} breadCrumbParent={breadCrumb.breadCrumbParent} />
          </div>
          <div className='bar__action-right d-flex'>
            {buttons && buttons.length > 0 && buttons.filter(item => item?.visible !== false).map((item, index) => {
              const Ic = Icon[item.icon as keyof typeof Icon ?? 'Plus']
              return <CanPer I={item.userAction} a={item.userSubject} key={index}>
                <Button color={item.color || 'primary'} onClick={item.actionClick} disabled={item.disabled} className='me-1 d-flex'>
                  <Ic fontSize={item.fontSize ?? 14} className='me-50' />
                  {String(t(item.title ?? ''))}
                </Button>
              </CanPer>
            })}
          </div>
        </div>
      </CardBody>
    </Card>
  </div>
}