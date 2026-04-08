// ** React Imports
import { Fragment, useEffect, useMemo, useState } from 'react'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Third Party Components
import { Bell, Check, Filter, Settings } from 'becoxy-icons'
import InfiniteScroll from "react-infinite-scroll-component"
import Select from "react-select"
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// ** Reactstrap Imports
import { Badge, DropdownMenu, DropdownItem, DropdownToggle, UncontrolledDropdown } from 'reactstrap'

// ** Utilities and Constants
import { NOTIFICATIONUSER } from '@src/domain/constants'
import api from '@src/infra/api'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { notificationError, notificationSuccess } from '@components/notifications'
import { renderFilter } from '@src/utility/Common'

const NotificationDropdown = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const [product, setProduct] = useState(null)
  const [optionsApp, setOptionsApp] = useState<any[]>([])

  const timeAgo = (dateString: string | Date): string => {
    const now = new Date()
    const date = new Date(dateString)
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
    const intervals: { [key: string]: number } = {
      năm: 31536000,
      tháng: 2592000,
      tuần: 604800,
      ngày: 86400,
      giờ: 3600,
      phút: 60
    }
  
    for (const key in intervals) {
      const interval = intervals[key]
      const count = Math.floor(diffInSeconds / interval)
      if (count >= 1) {
        return `${count} ${key} trước`
      }
    }
  
    return 'Vừa xong'
  }

  const mutationRead = useMutation({
    mutationKey: [NOTIFICATIONUSER.ACTION_TYPES.READ],
    mutationFn: api.notificationUserApi.readApi
  })

  const { data: countNotification, isLoading: isLoadingCount} = useQuery({
    queryKey: [NOTIFICATIONUSER.ACTION_TYPES.COUNT],
    queryFn: () => api.notificationUserApi.countApi({})
  })  

  const { 
    data: dataNotification, 
    hasNextPage, 
    fetchNextPage,
    isFetchingNextPage,
    isFetching, 
    refetch 
  } = useInfiniteQuery({
    queryKey: [NOTIFICATIONUSER.ACTION_TYPES.GET_PAGING, product],
    queryFn: async ({ pageParam }) => { 
      const queryFilter = []
      if (!isNullOrUndefined(product)) {
        queryFilter.unshift({ key: 'notification.product', value: product, ope: '==', predicate: ';' })
      }
      const rs = renderFilter(queryFilter, [], [''], [''])
      return await api.notificationUserApi.getPagingApi({
        Filter: rs,
        Keyword: "",
        Order: '',
        PageNumber: pageParam,
        PageSize: 20
      })
    },
    gcTime: 0,
    staleTime: 0,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { totalCount, pageNumber, pageSize } = lastPage
      if (totalCount > pageNumber * pageSize) {
        return pageNumber + 1
      }
      return undefined
    }
  })
  
  const loadMore = () => {            
    if (!isFetching && !isFetchingNextPage && hasNextPage) {
      fetchNextPage()
    }
  }
  
  const flattenData = useMemo(() => {
    return dataNotification?.pages.flatMap((page) => page.items) ?? []
  }, [dataNotification?.pages])

  const renderNotificationItems = () => {
    return (
      <Fragment>
        <InfiniteScroll
          dataLength={flattenData?.length || 0}
          next={loadMore}
          hasMore={hasNextPage}
          loader={<h4>Loading...</h4>}
          refreshFunction={refetch}
          className="notification-list"
          endMessage={
            flattenData?.length > 0 ? <p style={{ textAlign: 'center' }}>
              <b>{t('NoMoreNotificationsMessage')}</b>
            </p> : <>
              <p style={{ textAlign: 'center' }}>
                <b>{t('')}</b>
              </p>
            </>
          }
          pullDownToRefresh
          pullDownToRefreshThreshold={50}
          height={500}
          scrollableTarget="scrollableDiv"
        >
          {flattenData.map((item) => (
            <a
              key={item.id}
              className={classNames('notification-item', {
                'notification-item-unread': !item.isRead
              })}
              onClick={() => {
                window.open(item.websiteUrl, item.itemId)
                mutationRead.mutate({listNotificationId: [item.notificationId]},
                  {
                    onSuccess: (rs) => {
                      if (rs.isValid === true) {
                        queryClient.refetchQueries({ queryKey: [NOTIFICATIONUSER.ACTION_TYPES.COUNT]})
                        queryClient.refetchQueries({ queryKey: [NOTIFICATIONUSER.ACTION_TYPES.GET_PAGING] })
                      }
                    },
                    onError: () => {}
                  }
                )
              }}
            >
              <div className="notification-content">
                <div className="notification-avatar">
                  <Avatar key={item.id} imgHeight={50} imgWidth={50} img={item?.photo} />
                </div>
                <div className="notification-body">
                  <p className="notification-heading">{item.heading}</p>
                  <span className="notification-text">{item.content}</span>
                  <p className="notification-time">{timeAgo(item.createdDate)}</p>
                </div>
              </div>
            </a>
          ))}
        </InfiniteScroll>
      </Fragment>
    )
  }

  useEffect(() => {
    api.configApi.getConfigByCodeApi({code: "SHORT_LINK_APP"})
      .then(rs => {
        const data = JSON.parse(rs.value)
        setOptionsApp([
          { value: null, label: t("All") }, 
          ...(data?.map((x: any) => ({ value: x.productCode, label: `[${x.productCode}] ${x.shortName}` })) || [])
        ])
      })
      .catch(ex => console.log(ex))
  }, [])

  return (
    <Fragment>
      <UncontrolledDropdown tag='li' className='dropdown-notification nav-item me-25'>
        <DropdownToggle tag='a' className='nav-link' href='/' onClick={e => e.preventDefault()}>
          <Bell fontSize={21} />
          {!!countNotification && countNotification > 0 &&
            <Badge pill color='danger' className='badge-up'>
              {isLoadingCount || mutationRead.isPending ? '...' : countNotification > 99 ? "99+" : countNotification}
            </Badge> 
          }
        </DropdownToggle>
        <DropdownMenu end tag='ul' className='dropdown-menu-media mt-0'>
          <li className='dropdown-menu-header'>
            <DropdownItem className='d-flex align-items-center' tag='div' header>
              <h4 className='notification-title mb-0 me-auto'>{t("Notification")}</h4>
              <div className="d-flex align-items-center">
                <div className="header-icons">
                  <Check 
                    title='Đánh dấu đã đọc tất cả' 
                    fontSize={18}
                    onClick={() => {
                      mutationRead.mutate({listNotificationId: [], readAll: true},
                        {
                          onSuccess: (rs) => {
                            if (rs.isValid === true) {
                              notificationSuccess(t('Đánh dấu đã đọc tất cả thành công!'))
                              queryClient.refetchQueries({ queryKey: [NOTIFICATIONUSER.ACTION_TYPES.COUNT]})
                              queryClient.refetchQueries({ queryKey: [NOTIFICATIONUSER.ACTION_TYPES.GET_PAGING] })
                            }
                          },
                          onError: () => {
                            notificationError(t('Đánh dấu đã đọc tất cả không thành công!'))
                          }
                        }
                      )
                    }}
                  />
                </div>
                <div className="header-icons">
                  <Filter title='Lọc' fontSize={18} />
                </div>
                <div className="header-icons">
                  <Settings title='Thiết lập' fontSize={18} />
                </div>
              </div>
            </DropdownItem>
          </li>
          {false &&
          <li className='dropdown-menu-filter'>
            <Select
              value={optionsApp.find((val) => val.value === product)}
              onChange={(val) => {
                if (val?.value !== product) {
                  setProduct(val?.value ?? null)
                }
              }}    
              styles={{
                control: (baseStyles) => ({
                  ...baseStyles,
                  borderRadius: 0
                })
              }}     
              options={optionsApp}
              placeholder={t("")}
              className='react-select w-100'
              classNamePrefix='select'
              isClearable={true}
            />
          </li>}        
          {renderNotificationItems()}
        </DropdownMenu>
      </UncontrolledDropdown>
    </Fragment>
  )
}

export default NotificationDropdown