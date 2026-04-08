import React, {
  Fragment,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import * as Icon from 'becoxy-icons'
import { Button, TabContent, TabPane } from 'reactstrap'
import {
  TabComponent,
  TabItemDirective,
  TabItemsDirective
} from '@syncfusion/ej2-react-navigations'
import {
  ReflexContainer,
  ReflexElement,
  ReflexHandle,
  ReflexSplitter
} from 'react-reflex'
import Scrollbars from 'react-custom-scrollbars-2'

import 'react-reflex/styles.css'

import { ExternalInterfaceChild } from './ExternalInterfaceChild'
import { ExternalInterface } from './ExternalInterface'
import { ContentChild } from './ContentChild'
import TabAttachFile from '../../libs/AttachFile/tabAttachFile'
import Sidebar from '../../libs/sidebar'
import ModalHeader from '../../libs/modal-header'

import { IExternalInterface, ISettingTable, IStateChild } from '../../interface'
import { IRowSelected } from '../../ultility/any/ITableGrid'
import { isNullOrUndefined, isStringNullOrEmpty } from '../../func'
import { apiTableConfig } from '../../ultility/request'
import { renderColumnTableGrid } from '../../ultility/Export/functionExport'

const Header = memo((props: any) => {
  const {
    titleChild,
    stateChildId,
    activeTab,
    rowsSelectedChild,
    handleCloseDetail,
    t
  } = props

  const leftButtons = stateChildId?.[activeTab]?.buttons?.filter((item: any) => {
    return item.align !== 'right' && item.visible !== false
  })

  const rightButtons = stateChildId?.[activeTab]?.buttons?.filter((item: any) => {
    return item.align === 'right' && item.visible !== false
  })

  return (
    <div
      style={{ marginTop: '5px', marginBottom: '0px', paddingBottom: '5px' }}
      className="d-flex justify-content-between align-items-center bb-1"
    >
      <h5 className="m-0">{titleChild}</h5>

      <div className="me-auto ms-1 d-flex align-items-center">
        {leftButtons?.map((item: any, index: number) => {
          const Ic = Icon[(item.icon as keyof typeof Icon) ?? 'Plus']

          return (
            <Button
              color={item.color || 'primary'}
              onClick={() => {
                item.actionClick({ rowData: rowsSelectedChild?.[activeTab] })
              }}
              disabled={item.disabled}
              key={index}
              className="me-1 d-flex"
            >
              <Ic fontSize={item.fontSize ?? 14} className="me-50" />
              {String(t(item.title ?? ''))}
            </Button>
          )
        })}
      </div>

      <div className="ms-auto d-flex align-items-center">
        {rightButtons?.map((item: any, index: number) => {
          const Ic = Icon[(item.icon as keyof typeof Icon) ?? 'Plus']

          return (
            <Button
              color={item.color || 'primary'}
              onClick={() => {
                item.actionClick({ rowData: rowsSelectedChild?.[activeTab] })
              }}
              disabled={item.disabled}
              key={index}
              className="me-1 d-flex"
            >
              <Ic fontSize={item.fontSize ?? 14} className="me-50" />
              {String(t(item.title ?? ''))}
            </Button>
          )
        })}
      </div>

      <span>
        <Icon.X
          style={{ marginRight: 5 }}
          fontSize={20}
          onClick={handleCloseDetail}
          className="cursor-pointer"
        />
      </span>
    </div>
  )
})

const Content = memo((props: any) => {
  const {
    processEnv,
    _height,
    heightTop,
    activeTab,
    setActiveTab,
    onChangeTabChildren,
    stateChildId,
    t,
    windowSize,
    titleChild,
    heightBottom,
    format,
    listSettingTable,
    listColumn,
    rowsSelected,
    settotalChild,
    setrowsSelectedChild,
    files,
    loading,
    api,
    _totalChild,
    setupAcc,
    initAbility
  } = props

  const visibleChildren = useMemo(() => {
    return stateChildId?.filter((item: any) => {
      return item?.hidden !== true
    })
  }, [stateChildId])
  
  const attachedFiles = useMemo(() => {
    try {
      const parsed = JSON.parse(files)
      if (Array.isArray(parsed)) {
        return parsed
      }
      return []
    } catch (_error) {
      return []
    }
  }, [files])

  return (
    <div
      className="pane-content"
      id="reflex-bottom"
      style={{ height: `${_height - heightTop - 70}px` }}
    >
      <div className={'bg-white p-25'} style={{ border: '1px solid #e0e0e0' }}>
        <TabComponent
          overflowMode="Popup"
          heightAdjustMode="Auto"
          className="m-0"
          animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
          selectedItem={activeTab}
          selected={(e) => {
            setActiveTab(e.selectedIndex)
            if (onChangeTabChildren) {
              onChangeTabChildren(e.selectedIndex)
            }
          }}
        >
          <TabItemsDirective>
            {visibleChildren?.map((item: IStateChild, index: number) => {
              if (item.stateId !== 'AttachFile') {
                return (
                  <TabItemDirective
                    key={index}
                    headerText={`${t(item.stateName)}${item.isShowTotal !== false ? ` (${item.totalCount ?? _totalChild?.[index] ?? 0})` : ''}`}
                  />
                )
              }

              return (
                <TabItemDirective
                  key={index}
                  headerText={`${t(!isStringNullOrEmpty(item.stateName) ? item.stateName : 'File attached')}${item.isShowTotal !== false ? ` (${item.totalCount ?? attachedFiles.length})` : ''}`}
                />
              )
            })}
          </TabItemsDirective>
        </TabComponent>

        <div className="box form-box__border d-flex flex-column p-0">
          <TabContent activeTab={activeTab}>
            {visibleChildren?.map((item: IStateChild, index: number) => {
              if (!isNullOrUndefined(item.content)) {
                return (
                  <TabPane key={index} tabId={index}>
                    <ContentChild
                      content={item.content}
                      index={index}
                      stateChildId={stateChildId}
                      t={t}
                      titleChild={titleChild}
                      windowSize={windowSize}
                    />
                  </TabPane>
                )
              }

              if (item.stateId !== 'AttachFile') {
                return (
                  <TabPane key={index} tabId={index}>
                    <ExternalInterfaceChild
                      initAbility={initAbility}
                      index={index}
                      processEnv={processEnv}
                      windowSize={windowSize}
                      stateChildId={stateChildId}
                      titleChild={titleChild}
                      group={item.group}
                      showColumnChoose={true}
                      showToolbar={false}
                      format={format}
                      setupAcc={setupAcc}
                      height={item.height ?? (heightBottom - 95)}
                      stateId={item.stateId ?? ''}
                      viewIdTable={item.stateId ?? ''}
                      infiniteScroll={item.infiniteScroll ?? false}
                      dataSource={item?.dataSource ?? (rowsSelected?.id ? undefined : [])}
                      columns={item?.columns ?? listColumn?.[item.stateId] ?? undefined}
                      settingTb={listSettingTable?.[item.stateId] ?? {}}
                      totalCount={item?.totalCount}
                      summary={item.summary ?? true}
                      onChangeParam={item.onChangeParam}
                      toolbarTemplate={item?.toolbarTemplate}
                      isShowSearch={item.isShowSearch ?? true}
                      currentPageDefault={item.currentPageDefault}
                      rowsPerPageDefault={item.rowsPerPageDefault}
                      pageSizeOptions={item.pageSizeOptions}
                      selectionSetting={item.selectionSetting}
                      rowSelected={(args: IRowSelected) => {
                        if (item.rowSelected) {
                          item.rowSelected(args)
                        }

                        setrowsSelectedChild((prev: any) => {
                          return {
                            ...prev,
                            [activeTab]: args.selected
                          }
                        })
                      }}
                      callback={(a: any) => {
                        setTimeout(() => {
                          settotalChild((prev: any) => {
                            return {
                              ...prev,
                              [index]: a.total
                            }
                          })
                        }, (index + 1) * 50)
                      }}
                      checkInitSub={item.checkInitSub}
                      dataSelected={item.dataSelected}
                      querySelectDefault={item.querySelectDefault}
                      queryKeyDataView={[rowsSelected?.id]}
                      allowPaging={item.allowPaging}
                      allowResizing={item.allowResizing}
                      allowFiltering={item.allowFiltering}
                      allowSortering={item.allowSortering}
                      t={t}
                      api={api}
                      hasIndex={true}
                      breakText={item.breakText}
                      loading={loading}
                      rowClassName={item.rowClassName}
                      allowFilterClient={true}
                      typeCheckbox={item.typeCheckbox}
                      onDataChange={item.onDataChange}
                    />
                  </TabPane>
                )
              }

              return (
                <TabPane tabId={index} key={index}>
                  <TabAttachFile
                    height={item.height ?? (heightBottom - 80)}
                    listFile={files}
                    t={t}
                    command={item?.attackFile?.command}
                    commandClick={item?.attackFile?.commandClick}
                  />
                </TabPane>
              )
            })}
          </TabContent>
        </div>
      </div>
    </div>
  )
})

export const ExternalInterfaceExtend = (props: IExternalInterface) => {
  const {
    toolbarTemplate,
    paramToolbar,
    currentPageDefault,
    queryOrderDefault,
    rowsPerPageDefault,
    selectionSetting,
    isShowSearch,
    queryKeyDataView,
    isSelectMulti,
    canContextMenuItems,
    handleContextMenuClick,
    rowSelected,
    dataSourceFilter,
    infiniteScroll,
    listContextHide,
    querySelectDefault,
    api,
    t,
    contextMenuOpen,
    stateId,
    viewIdTable,
    height,
    hasIndex,
    dataSelected,
    allowFiltering,
    allowSortering,
    showColumnChoose,
    typeCheckbox,
    format,
    rowSelection,
    dataSource,
    columns,
    totalCount,
    breakText,
    allowPaging,
    allowResizing,
    showUltilities,
    handleDoubleContextMenuClick,
    stateChildId,
    titleChild,
    loading,
    checkInitSub,
    checkInit,
    hasWorkflow,
    apiWorkflow,
    rowClassName,
    printApi,
    allowFilterClient,
    ultilities,
    summary,
    hideSelectAll,
    onChangeParam,
    showToolbar,
    initAbility,
    pageSizeOptions,
    onDataChange,
    onColumnChange,
    group,
    onChangeTabChildren,
    exportExcel,
    processEnv,
    setupAcc,
    showHelp,
    onExpandClick,
    sumTotal,
    keyword
  } = props

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window

    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }

    window.addEventListener('resize', handleWindowResize)

    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const zoomImgRef: any = useRef(null)

  const getPosition = (e: any) => {
    const w = window.innerWidth / 2
    const h = window.innerHeight / 2

    const x = e.clientX
    const y = e.clientY

    if (x >= w && y >= h) {
      return 'bottom right'
    }
    if (x >= w && y < h) {
      return 'top right'
    }
    if (x < w && y >= h) {
      return 'bottom left'
    }
    if (x < w && y < h) {
      return 'top left'
    }
    return 'top left'
  }

  const handleMouseMove = (e: any, src: any) => {
    if (zoomImgRef.current) {
      document.body.removeChild(zoomImgRef.current)
      zoomImgRef.current = null
    }

    const img = document.createElement('img')
    img.src = src
    img.style.transformOrigin = getPosition(e)
    img.classList.add('zoom-image', 'zoom-image-hover')
    img.style.left = `${e.clientX + 10}px`
    img.style.top = `${e.clientY + 10}px`
    document.body.appendChild(img)
    zoomImgRef.current = img
  }

  const handleMouseLeave = () => {
    if (zoomImgRef.current) {
      document.body.removeChild(zoomImgRef.current)
      zoomImgRef.current = null
    }
  }

  const _height = height ?? 500
  const sizeDefault = useMemo(() => {
    return [1, 0]
  }, [])
  const sizeOpen = useMemo(() => {
    return [0.5, 0.5]
  }, [])

  const [sizes, setSizes] = useState<any[]>(sizeDefault)
  const [heightTop, setHeightTop] = useState<number>(_height)
  const [heightBottom, setHeightBottom] = useState<number>(0)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [rowsSelected, setRowsSelected] = useState<any>({})
  const [rowsSelectedChild, setrowsSelectedChild] = useState<any>({})
  const [totalChild, settotalChild] = useState<any>({})
  const [_totalChild, _settotalChild] = useState<any>({})
  const [openModal] = useState<boolean>(false)

  const handleOpenModal = () => {
    // keep original behavior
  }

  const handleResizeStop = (event: any) => {
    const { domElement } = event
    const nextHeightTop = domElement.clientHeight

    setHeightTop(nextHeightTop)
    setHeightBottom(_height - nextHeightTop)
  }

  const handleOpenDetail = () => {
    setSizes(sizeOpen)
    setHeightTop(_height / 2)
    setHeightBottom(_height / 2)
  }

  const handleCloseDetail = () => {
    setActiveTab(0)

    if (onChangeTabChildren) {
      onChangeTabChildren(0)
    }

    setSizes(sizeDefault)
    setHeightTop(_height)
    setHeightBottom(0)
  }

  const files = useMemo(() => {
    return isStringNullOrEmpty(rowsSelected?.file) ? '[]' : rowsSelected?.file
  }, [rowsSelected?.file])

  const _rowSelected = (args: IRowSelected) => {
    setActiveTab(0)

    if (onChangeTabChildren) {
      onChangeTabChildren(0)
    }

    const selected = args.rowData

    if (
      selected &&
      !args.rightClick &&
      stateChildId &&
      stateChildId?.length > 0 &&
      isNullOrUndefined(selected?.field)
    ) {
      setRowsSelected(args.rowData)
      handleOpenDetail()
    }

    if (args.selected?.length === 0 || args.rightClick) {
      setRowsSelected({})
      handleCloseDetail()
    }
  }

  useEffect(() => {
    _settotalChild((prev: any) => {
      return {
        ...prev,
        ...totalChild
      }
    })
  }, [totalChild])

  useEffect(() => {
    if (sizes?.[1] === 0) {
      setActiveTab(0)
      if (onChangeTabChildren) {
        onChangeTabChildren(0)
      }
    }
  }, [sizes?.[1], onChangeTabChildren])

  const [listColumn, setListColumn] = useState<any>({})
  const [listSettingTable, setListSettingTable] = useState<any>({})

  const renderColumn = async (id: string) => {
    const res = await apiTableConfig(
      {
        ParaJson: JSON.stringify({
          ViewId: id
        })
      },
      processEnv?.REACT_APP_BASE_URL
    )

    const parsedData = JSON.parse(res?.[0]?.dataJson ?? '[]')
    const listSetting: any[] = JSON.parse(parsedData?.[0]?.DataSetting ?? '[]')
    const rawColumns: any[] = JSON.parse(parsedData?.[0]?.Data ?? '[]')
    const nextSettingTable: any = {}
    const nextListColumn: any = {}

    stateChildId?.forEach((item: any) => {
      const ls = listSetting.find((settingItem) => {
        return (settingItem?.ViewId ?? '').toLowerCase() === (item?.stateId ?? '').toLowerCase()
      })

      const more = JSON.parse(isStringNullOrEmpty(ls?.More) ? '{}' : ls?.More)
      const groupData = JSON.parse(
        isStringNullOrEmpty(ls?.GroupData) ? '{}' : ls?.GroupData
      )

      const obj: ISettingTable = {
        ...more,
        tree_isTree: more?.isTree ?? false,
        showGroupIcon: groupData?.showGroupIcon ?? true,
        hiddenColumnGroup: groupData?.hiddenColumnGroup ?? true,
        isGroup: group?.groupAble ?? groupData?.isGroup ?? false,
        isGroupClient: groupData?.isGroupClient ?? false
      }

      nextSettingTable[item.stateId] = obj

      const childColumns = rawColumns.filter((columnItem) => {
        return (columnItem?.ViewId ?? '').toLowerCase() === (item?.stateId ?? '').toLowerCase()
      })

      const builtColumns = renderColumnTableGrid([], t, {
        hasIndex: item?.hasIndex ?? true,
        breakText: item?.breakText ?? more?.breakText,
        hasWorkflow: false,
        levelGroup: 0,
        responseColumn: childColumns,
        setupAcc,
        showCheckBox: !isNullOrUndefined(
          item?.selectionSetting?.typeCheckbox ?? item.typeCheckbox
        ),
        handleMouseLeave,
        handleMouseMove
      })

      if (item?.onColumnChange) {
        item.onColumnChange(builtColumns, (col: any) => {
          nextListColumn[item.stateId] = col
        })
      } else {
        nextListColumn[item.stateId] = builtColumns
      }
    })

    setListSettingTable(nextSettingTable)
    setListColumn(nextListColumn)
  }

  const listStateColumnChild = useMemo(() => {
    return (
      stateChildId
        ?.filter((item: any) => {
          return isNullOrUndefined(item.columns)
        })
        .map((item: any) => {
          return item.stateId
        }) ?? []
    ).join()
  }, [stateChildId])

  useEffect(() => {
    if (!isStringNullOrEmpty(listStateColumnChild) && (sizes?.[1] > 0 || openModal)) {
      renderColumn(listStateColumnChild)
    }
  }, [listStateColumnChild, sizes?.[1], openModal])

  const headerProps = useMemo(() => {
    return {
      titleChild,
      stateChildId,
      activeTab,
      rowsSelectedChild,
      handleCloseDetail,
      t
    }
  }, [titleChild, stateChildId, activeTab, rowsSelectedChild, t])

  const contentProps = useMemo(() => {
    return {
      processEnv,
      _height,
      heightTop,
      activeTab,
      setActiveTab,
      onChangeTabChildren,
      stateChildId,
      t,
      windowSize,
      titleChild,
      heightBottom,
      format,
      listSettingTable,
      listColumn,
      rowsSelected,
      settotalChild,
      rowsSelectedChild,
      setrowsSelectedChild,
      files,
      loading,
      api,
      _totalChild,
      setupAcc,
      initAbility
    }
  }, [
    processEnv,
    _height,
    heightTop,
    activeTab,
    onChangeTabChildren,
    stateChildId,
    t,
    windowSize,
    titleChild,
    heightBottom,
    format,
    listSettingTable,
    listColumn,
    rowsSelected,
    files,
    loading,
    api,
    _totalChild,
    setupAcc,
    initAbility
  ])

  return (
    <div style={{ height: `${windowSize.innerHeight - 180}px` }}>
      <ReflexContainer orientation="horizontal">
        <ReflexElement flex={sizes[0]} minSize={0} onStopResize={handleResizeStop}>
          <div className="pane-content" id="reflex-top">
            <div
              onMouseUp={(e) => {
                if (e?.button === 2) {
                  handleCloseDetail()
                }
              }}
            >
              <ExternalInterface
                setupAcc={setupAcc}
                processEnv={processEnv}
                windowSize={windowSize}
                showColumnChoose={showColumnChoose}
                isSelectMulti={isSelectMulti}
                dataSourceFilter={dataSourceFilter}
                totalCount={totalCount}
                dataSource={dataSource}
                columns={columns}
                exportExcel={exportExcel}
                rowSelection={rowSelection}
                format={format}
                stateId={stateId}
                listColumn={listColumn}
                stateChildId={stateChildId}
                selectionSetting={selectionSetting}
                height={heightTop - 5}
                viewIdTable={viewIdTable}
                currentPageDefault={currentPageDefault}
                rowsPerPageDefault={rowsPerPageDefault}
                pageSizeOptions={pageSizeOptions}
                queryOrderDefault={queryOrderDefault}
                queryKeyDataView={queryKeyDataView}
                handleContextMenuClick={handleContextMenuClick}
                allowFiltering={allowFiltering}
                allowSortering={allowSortering}
                onExpandClick={onExpandClick}
                rowSelected={(args: IRowSelected) => {
                  if (rowSelected) {
                    rowSelected(args)
                  }
                  _rowSelected(args)
                }}
                infiniteScroll={infiniteScroll}
                group={group}
                allowPaging={allowPaging}
                allowResizing={allowResizing}
                listContextHide={listContextHide}
                querySelectDefault={querySelectDefault}
                contextMenuOpen={contextMenuOpen}
                canContextMenuItems={canContextMenuItems}
                typeCheckbox={typeCheckbox}
                t={t}
                api={api}
                toolbarTemplate={toolbarTemplate}
                paramToolbar={paramToolbar}
                hasIndex={hasIndex}
                breakText={breakText}
                dataSelected={dataSelected}
                handleDoubleContextMenuClick={handleDoubleContextMenuClick}
                loading={loading}
                checkInit={checkInit}
                checkInitSub={checkInitSub}
                hasWorkflow={hasWorkflow}
                apiWorkflow={apiWorkflow}
                rowClassName={rowClassName}
                printApi={printApi}
                showUltilities={showUltilities}
                allowFilterClient={allowFilterClient}
                summary={summary}
                hideSelectAll={hideSelectAll}
                ultilities={ultilities}
                onChangeParam={onChangeParam}
                showToolbar={showToolbar}
                initAbility={initAbility}
                isShowSearch={isShowSearch}
                onDataChange={onDataChange}
                onColumnChange={onColumnChange}
                showHelp={showHelp}
                sumTotal={sumTotal}
                keyword={keyword}
              />
            </div>
          </div>
        </ReflexElement>

        {stateChildId && stateChildId.length > 0 && (
          <ReflexSplitter style={{ display: sizes[1] === 0 ? 'none' : 'block' }} />
        )}

        {stateChildId && stateChildId.length > 0 && (
          <ReflexElement
            flex={sizes[1]}
            style={{ height: `${_height - heightTop - 150}px` }}
            minSize={0}
          >
            <ReflexHandle className="handle">
              {!(sizes[1] === 0) && <Header {...headerProps} />}
            </ReflexHandle>
            {!(sizes[1] === 0) && <Content {...contentProps} />}
          </ReflexElement>
        )}
      </ReflexContainer>

      {openModal && (
        <Sidebar open={openModal} toggleSidebar={handleOpenModal} width={1000}>
          <Scrollbars
            className="customizer-content"
            style={{ height: `calc(${windowSize.innerHeight - 58}px)` }}
          >
            <ModalHeader
              typeModal={'View'}
              handleModal={handleOpenModal}
              title={titleChild ?? 'Detail'}
            />
            <Header {...headerProps} />
            <Content {...contentProps} />
          </Scrollbars>
          <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
          >
            <Fragment>
              <Button color="secondary" onClick={handleOpenModal} outline>
                {t('Close') as any}
              </Button>
            </Fragment>
          </div>
        </Sidebar>
      )}
    </div>
  )
}
