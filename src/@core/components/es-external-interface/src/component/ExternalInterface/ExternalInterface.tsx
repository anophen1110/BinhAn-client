/* eslint-disable indent */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { configNumber, convertDate, convertDateTimeRangeToString, findItem, getCurrentOrganization, getCurrentOrganizationId, isBoolean, isNullOrUndefined, isNumber, isObjEmpty, isStringNullOrEmpty, renderCodeScreen, renderResponse, screenView, useDebounce } from "../../func"
import { IExternalInterface, ISettingTable } from "../../interface"
import { operator, predicate } from "../../ultility/any/constantOperator"
import { renderColumnTableGrid } from "../../ultility/Export/functionExport"
import { ColumnTable, GridComponent } from 'es-grid-template'
import TextInputNoCtrl from "../../libs/input-no-control/input-text"
import { ExportExcel, Grid, HelpCircle } from 'becoxy-icons'
import { apiGetDataView, apiTableConfig, BASE_URL, CDN_URL_VIEW, getToken } from "../../ultility/request"
import { messageBoxConfirmResetWorkflow, WorkflowModal, WorkflowModalType } from "es-workflow-template"
import PrintComponent, { IFPrintComponentRef } from "es-print-template"
import { IRowSelected } from "../../ultility/any/ITableGrid"
import ModalComponentSetView from "./modalSetView"
import Dropdown from "rc-master-ui/lib/dropdown"
import { MenuProps } from "rc-master-ui"
import ModalPermissionView from "../PermissionView/modalPermissionView"
import { notificationError } from "../../libs/notifications"
import { getStorage, renderData } from "./func"
import { GuidSidebar, HelpEventOpen } from "@esvndev/es-template-help"
import { ExportExcelComponent } from "../export"

type TWindowSize = {
  innerWidth: number
  innerHeight: number
}

const getWindowSize = (): TWindowSize => {
  return {
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight
  }
}

export const ExternalInterface = React.memo((props: IExternalInterface) => {
  const { toolbarTemplate, paramToolbar, currentPageDefault, infiniteScroll, setSettingTb,
    queryOrderDefault, rowsPerPageDefault, isShowSearch, exportExcel, allowFiltering, allowSortering,
    queryKeyDataView, isSelectMulti, canContextMenuItems, onExpandClick, sumTotal: sumTotalProp,
    handleContextMenuClick, rowSelected, dataSourceFilter, keyword: keywordDefault,
    listContextHide, querySelectDefault, t, contextMenuOpen,
    stateId, viewIdTable, height, hasIndex, dataSelected,
    showColumnChoose, typeCheckbox, format, rowSelection,
    dataSource, columns, totalCount, breakText, pageSizeOptions,
    handleDoubleContextMenuClick, allowResizing, summary, hasWorkflow, apiWorkflow, allowFilterClient,
    rowClassName, showToolbar, allowPaging, checkInit, checkInitSub, printApi, showUltilities, ultilities, selectionSetting,
    onChangeParam, stateChildId, onDataChange, onColumnChange, group, showHelp, processEnv, setupAcc, initAbility
  } = props
  const RENDER = useMemo(() => {
    return {
      ACTION_TYPES: {
        REPORT: "RENDER/REPORT",
        DOCUMENT: "RENDER/DOCUMENT"
      },
      URL_API: {
        REPORT_API: `${processEnv?.REACT_APP_BASE_URL ?? BASE_URL}/api/render/report`,
        DOCUMENT_API: `${processEnv?.REACT_APP_BASE_URL ?? BASE_URL}/api/render/document`
      }
    }
  }, [processEnv?.REACT_APP_BASE_URL])
  const timeout = useRef<any>(null)
  const timeout_keyword = useRef<any>(null)
  const timeoutColumn = useRef<any>(null)
  const timeoutColumn2 = useRef<any>(null)

  const zoomImgRef: any = useRef(null)

  const getPosition = useCallback((e: MouseEvent | any) => {
    const w = window.innerWidth / 2
    const h = window.innerHeight / 2
    const x = e.clientX
    const y = e.clientY

    if (x >= w && y >= h) {
      return "bottom right"
    }
    if (x >= w && y < h) {
      return "top right"
    }
    if (x < w && y >= h) {
      return "bottom left"
    }
    return "top left"
  }, [])

  const handleMouseMove = useCallback(
    (e: any, src: string) => {
      if (zoomImgRef.current) {
        zoomImgRef.current.remove()
        zoomImgRef.current = null
      }

      const img = document.createElement("img")
      img.src = src
      img.style.transformOrigin = getPosition(e)
      img.style.left = `${e.clientX + 10}px`
      img.style.top = `${e.clientY + 10}px`
      img.classList.add("zoom-image", "zoom-image-hover")
      document.body.appendChild(img)
      zoomImgRef.current = img
    },
    [getPosition]
  )

  const handleMouseLeave = useCallback(() => {
    if (zoomImgRef.current) {
      zoomImgRef.current.remove()
      zoomImgRef.current = null
    }
  }, [])

  const dateRange = useMemo(() => {
    return (
      paramToolbar?.find((x) => {
        return x.type === "listDate"
      })?.data?.type ??
      paramToolbar?.find((x) => {
        return x.type === "daterange"
      })?.data
    )
  }, [paramToolbar])

  const printRef = useRef<IFPrintComponentRef>(null)

  const productCode = processEnv?.REACT_APP_PRODUCT_CODE ?? process.env.REACT_APP_PRODUCT_CODE
  const [isFirst, setIsFirst] = useState<boolean>(true)
  const isSHowUltilities = showUltilities ?? true
  const { storageSearchTerm, storageQueryFilter } = useMemo(() => {
    return getStorage(stateId)
  }, [stateId])

  const organization = useMemo(() => {
    return getCurrentOrganization()
  }, [])

  const organizationId = useMemo(() => {
    return getCurrentOrganizationId()
  }, [])
  const loginId = useMemo(() => {
    return localStorage.getItem("sub")
  }, [])
  const keyscreen = `${loginId}_${organizationId}_${stateId}_${window.location.pathname}`

  const [view, setView] = useState<string>('')

  useEffect(() => {
    setView(screenView?.[keyscreen] ?? stateId)
  }, [screenView?.[keyscreen], stateId])

  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'
  const localeLanguage = useMemo(() => {
    return require(`@public/assets/data/locales/${lang}.json`)
  }, [lang])
  const [workflowModal, setWorkflowModal] = useState<WorkflowModalType>("")
  const [dataItem, setDataItem] = useState({})
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [dataView, setDataView] = useState<{ Data: any[], Total: number, Tree: any }>({ Data: [], Total: 0, Tree: {} })
  const [currentPage, setCurrentPage] = useState<number>(currentPageDefault ?? 1)
  const [rowsPerPage, setRowsPerPage] = useState<number>(rowsPerPageDefault ?? 200)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [queryOrder, setQueryOrder] = useState<any>(queryOrderDefault ?? [])
  const [queryFilter, setQueryFilter] = useState<any[]>(storageQueryFilter ?? [])
  const [optionView, setOptionView] = useState<any[]>([])
  const [headerColumns, setHeaderColumns] = useState<ColumnTable[]>([])
  const [loadView, setLoadView] = useState(true)

  const selected = useMemo(() => {
    if (Array.isArray(dataSelected)) {
      return dataSelected
    }
    if (isNullOrUndefined(dataSelected) || isObjEmpty(dataSelected)) {
      return []
    }
    return [dataSelected]
  }, [dataSelected])

  const [_rowsSelected, _setRowSelected] = useState<any[]>(selected)
  const [groupColumns, setGroupColumns] = useState<string[]>(group?.groupColumns ?? [])
  const [settingTable, setSettingTable] = useState<any>({})
  const [paraJson, setParaJson] = useState<any>({})
  const [sumTotal, setSumTotal] = useState<any>(sumTotalProp)
  //
  const [openModalPermission, setOpenModalPermission] = useState<boolean>(false)
  const handleModalPermission = useCallback(() => {
    setOpenModalPermission((prev) => {
      return !prev
    })
  }, [])
  //modalSetView
  const [openModalSetView, setOpenModalSetView] = useState<boolean>(false)
  const [typeModalView, setTypeModalView] = useState<'Edit' | 'Del' | 'Add'>('Add')
  const handleModalSetView = useCallback(() => {
    setOpenModalSetView((prev) => {
      return !prev
    })
  }, [])
  //Đưa ra danh sách dữ liệu theo bảng
  const [windowSize, setWindowSize] = useState<TWindowSize>(getWindowSize())
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  useEffect(() => {
    setHeaderColumns([...(columns ?? [])])
  }, [columns])

  useEffect(() => {
    timeout_keyword.current = setTimeout(() => {
      setSearchTerm(keywordDefault ?? '')
    }, 200)
    return () => {
      clearTimeout(timeout_keyword.current)
    }
  }, [keywordDefault])
  useEffect(() => {
    timeout_keyword.current = setTimeout(() => {
      setSearchTerm(storageSearchTerm ?? '')
    }, 200)
    return () => {
      clearTimeout(timeout_keyword.current)
    }
  }, [storageSearchTerm])

  useEffect(() => {
    const fetchViews = async () => {
      if (!stateId) {
        return
      }

      const q1 = [
        {
          keyCode: "parentView",
          key: "parentView",
          ope: "==",
          value: stateId,
          predicate: ";"
        }
      ]

      const lv = await apiGetDataView(
        {
          ParaJson: JSON.stringify({
            ViewId: "sys_table_config_viewId",
            StateId: "sys_table_config_viewId",
            Filter: JSON.stringify(q1),
            Order: "",
            PageNumber: 1,
            PageSize: 200,
            OrganizationId: getCurrentOrganizationId()
          }),
          ParaView: JSON.stringify({
            ProductCode: productCode,
            Code: stateId,
            OrganizationId: getCurrentOrganizationId()
          })
        },
        processEnv?.REACT_APP_BASE_URL
      )

      setOptionView(
        (Array.isArray(lv) ? lv : []).map((x: any) => {
          return {
            ...x,
            viewId: x.code,
            viewName: x.name,
            value: x.code,
            key: x.code,
            label: x.name ?? x.code
          }
        })
      )
    }

    if (isNullOrUndefined(columns)) {
      fetchViews()
    }
  }, [columns, loadView, stateId, productCode, processEnv?.REACT_APP_BASE_URL])

  useEffect(() => {
    setDataView({ Data: [], Total: 0, Tree: {} })
    setQueryFilter([])
    setQueryOrder([])
    setHeaderColumns([])
    printRef.current?.getListTemplate()
  }, [stateId])

  const getData = () => {
    if (isStringNullOrEmpty(view)) {
      return
    }
    renderData({
      id: view,
      processEnv,
      more1: {
        columns: columns ?? headerColumns ?? [],
        currentPage,
        dataSource,
        dataView,
        hasWorkflow,
        paramToolbar,
        productCode,
        queryFilter,
        queryOrder,
        querySelectDefault,
        rowsPerPage,
        searchTerm,
        setDataView,
        setIsLoading,
        stateId,
        setParaJson,
        setSumTotal
      }
    })
  }

  const keyword = useDebounce(searchTerm, 500)
  useEffect(() => {
    timeout.current = setTimeout(() => {
      getData()
      if (onChangeParam && isFirst === false) {
        onChangeParam({
          keyword,
          pageNumber: currentPage,
          pageSize: rowsPerPage,
          queryFilter,
          queryOrder
        })
      }
      setIsFirst(false)
    }, 200)
    return () => {
      clearTimeout(timeout.current)
    }
  }, [keyword, currentPage, queryFilter, queryOrder, rowsPerPage, viewIdTable, view, ...(queryKeyDataView ?? [])])

  const updateScreenView = (nextView: string) => {
    setView(nextView)
    localStorage.setItem(
      "screenView",
      JSON.stringify({ ...screenView, [keyscreen]: nextView })
    )
  }

  useEffect(() => {
    const hasCurrentScreenView = optionView?.some((a) => {
      return a.viewId === screenView?.[keyscreen]
    })

    if (optionView?.length > 0 && !hasCurrentScreenView) {
      if (stateId !== view) {
        updateScreenView(stateId)
      }
      return
    }

    if (
      (!optionView || optionView.length === 0) &&
      isStringNullOrEmpty(screenView?.[keyscreen])
    ) {
      if (stateId !== view) {
        updateScreenView(stateId)
      }
    }
  }, [optionView, stateId, view, loadView, keyscreen, updateScreenView])

  const reload = (_check: any) => {
    if (!isNullOrUndefined(_check) && ((isNumber(_check) && _check === 0) || (isBoolean(_check) && _check))) {
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => {
        getData()
      }, 200)
    }
  }
  useEffect(() => {
    reload(checkInit)
  }, [checkInit])
  useEffect(() => {
    reload(checkInitSub?.checkInit1)
  }, [checkInitSub?.checkInit1])
  useEffect(() => {
    reload(checkInitSub?.checkInit2)
  }, [checkInitSub?.checkInit2])
  useEffect(() => {
    reload(checkInitSub?.checkInit3)
  }, [checkInitSub?.checkInit3])
  useEffect(() => {
    reload(checkInitSub?.checkInit4)
  }, [checkInitSub?.checkInit4])
  useEffect(() => {
    reload(checkInitSub?.checkInit5)
  }, [checkInitSub?.checkInit5])
  useEffect(() => {
    reload(checkInitSub?.checkInit6)
  }, [checkInitSub?.checkInit6])
  useEffect(() => {
    reload(checkInitSub?.checkInit7)
  }, [checkInitSub?.checkInit7])
  useEffect(() => {
    reload(checkInitSub?.checkInit8)
  }, [checkInitSub?.checkInit8])
  useEffect(() => {
    reload(checkInitSub?.checkInit9)
  }, [checkInitSub?.checkInit9])
  useEffect(() => {
    reload(checkInitSub?.checkInit10)
  }, [checkInitSub?.checkInit10])

  useEffect(() => {
    if (onDataChange) {
      onDataChange(dataView.Data, (a: any[]) => setDataView((old) => ({ ...old, Data: a })))
    }
  }, [dataView.Data])

  //#region Column
  const [responseColumns, setResponseColumns] = useState<any[]>([])
  const renderColumn = useCallback(
    async (id: string) => {
      const res = await apiTableConfig(
        {
          ParaJson: JSON.stringify({
            ViewId: id,
            OrganizationId: getCurrentOrganizationId()
          })
        },
        processEnv?.REACT_APP_BASE_URL
      )
      const parsedData = JSON.parse(res?.[0]?.dataJson ?? "[]")
      const parsedSetting = JSON.parse(parsedData?.[0]?.DataSetting ?? "[]")?.[0]
      const more = JSON.parse(
        isStringNullOrEmpty(parsedSetting?.More) ? "{}" : parsedSetting?.More
      )
      const groupData = JSON.parse(isStringNullOrEmpty(parsedSetting?.GroupData) ? "{}" : parsedSetting?.GroupData)
      
      const obj: ISettingTable = {
        ...more,
        showView: more?.showView ?? false,
        tree_isTree: more?.isTree ?? false,
        showGroupIcon: groupData?.showGroupIcon ?? true,
        hiddenColumnGroup: groupData?.hiddenColumnGroup ?? true,
        isGroup: group?.groupAble ?? groupData?.isGroup ?? false,
        isGroupClient: groupData?.isGroupClient ?? false
      }

      if (!obj.isGroup) {
        setGroupColumns([])
      } else if (!group?.groupColumns) {
        setGroupColumns(
          JSON.parse(
            isStringNullOrEmpty(groupData?.tableGroup) ? "[]" : groupData?.tableGroup
          )?.map((a: any) => {
            return a.field
          }) ?? []
        )
      }

      setSettingTable(obj)
      setSettingTb?.(obj)
      setResponseColumns(res ?? [])
    },
    [group?.groupAble, group?.groupColumns, processEnv?.REACT_APP_BASE_URL, setSettingTb, setSettingTable]
  )

  useEffect(() => {
    timeoutColumn.current = setTimeout(() => {
      if (responseColumns?.[0]?.dataJson) {
        const r = renderColumnTableGrid(
          responseColumns,
          t,
          {
            hasIndex: hasIndex ?? true,
            breakText: breakText ?? settingTable?.breakText,
            hasWorkflow,
            levelGroup: groupColumns.length,
            settingTable,
            setupAcc,
            showCheckBox: !isNullOrUndefined(selectionSetting?.typeCheckbox ?? typeCheckbox),
            handleMouseLeave,
            handleMouseMove
          })
        if (onColumnChange) {
          onColumnChange(r, setHeaderColumns)
        } else {
          setHeaderColumns(() => [...(r ?? [])])
        }
      }
    }, 200)
    return () => {
      clearTimeout(timeoutColumn.current)
    }
  }, [responseColumns, groupColumns])

  useEffect(() => {
    if (view && isNullOrUndefined(columns)) {
      timeoutColumn2.current = setTimeout(() => {
        renderColumn(view ?? viewIdTable)
      }, 200)
      return () => {
        clearTimeout(timeoutColumn2.current)
      }
    }
  }, [view])
  //#endregion

  useEffect(() => {
    const _sumTotal = { ...(sumTotal ?? {}), ...(sumTotalProp ?? {}) }
    const _column = columns ?? headerColumns ?? []
    if (_column.length > 0 && !isObjEmpty(_sumTotal)) {
      if (settingTable?.showSum && settingTable?.showSumTotal !== false) {
        setHeaderColumns((prev) => prev.map(pr => {
          const _ = _sumTotal?.[pr.field]
          if (_) {
            pr.summaryTemplate = () => _
          }
          return pr
        }))
      }
    }
  }, [sumTotal, sumTotalProp, headerColumns])

  const [openModalExportExcel, setOpenModalExportExcel] = useState(false)
  const handleModalExportExcel = useCallback(() => {
    setOpenModalExportExcel((prev) => {
      return !prev
    })
  }, [])

  const handlePrint = useCallback(
    async (type: string, name: string) => {
      const fetched = printApi?.apiGetData && (await printApi.apiGetData(type, name))
      const obj = printApi?.data ?? fetched ?? _rowsSelected?.[0]
      const statePrint = stateChildId?.filter((a) => {
        return a.isPrint
      }) ?? []

      if (!isObjEmpty(obj) && statePrint.length > 0) {
        for (const item of statePrint) {
          const query = item?.querySelectDefault
          const detail = await apiGetDataView(
            {
              ParaJson: JSON.stringify({
                Filter: JSON.stringify(query),
                Order: "",
                PageNumber: 1,
                PageSize: 1000,
                Keyword: "",
                ViewId: item.stateId,
                StateId: item.stateId,
                OrganizationId: getCurrentOrganizationId()
              })
            },
            processEnv?.REACT_APP_BASE_URL
          )
            .then((res: any) => {
              return renderResponse(res)
            })
            .catch(() => {
              notificationError(`${t("getDataError")}: ${item.stateId}`)
              return []
            })

          obj[item.stateId] = detail
        }
      }

      return obj
    },
    [printApi, _rowsSelected, stateChildId, processEnv?.REACT_APP_BASE_URL, t]
  )

  //#region Toolbar
  const code_screen = renderCodeScreen()
  
  const hasPerAdd = initAbility?.can('ADD_VIEW', code_screen as any)
  const hasPerEdit = initAbility?.can('EDIT_VIEW', code_screen as any)
  const hasPerDelete = initAbility?.can('DELETE_VIEW', code_screen as any)
  //Kiểm tra có quyền phân quyền chức năng
  const hasPerAssignPer = initAbility?.can('OPEN', "PermissionViewFunction" as any)

  const listView = useMemo(() => {
    return (
      optionView?.map((a: any, i: number) => {
        return {
          key: `2-2-${i}`,
          label: (
            <span className={view === a.viewId ? "menuitem-child-selected" : ""}>
              {a.label}
            </span>
          ),
          onClick: () => {
            updateScreenView(a.viewId)
          }
        }
      }) ?? []
    )
  }, [optionView, view, updateScreenView])

  const itemsListView: MenuProps['items'] = useMemo(() => {
    return [
      {
        key: "1",
        type: "group",
        label: (
          <div style={{ color: "#000000", fontWeight: 500 }}>
            {t("TEI_ListView") as string}
          </div>
        ),
        children: listView
      },
      {
        type: "divider"
      },
      {
        key: "2",
        type: "group",
        label: (
          <div style={{ color: "#000000", fontWeight: 500 }}>
            {t("TEI_ManageView") as string}
          </div>
        ),
        children: [
          {
            key: "2-1",
            label: t("TEI_SettingView") as string,
            className: ultilities?.showSetting === false ? "custom-hidden" : "",
            children: [
              (hasPerAdd === true) && {
                key: "2-1-1",
                label: t("TEI_AddView") as string,
                onClick: () => {
                  handleModalSetView()
                  setTypeModalView("Add")
                }
              },
              (hasPerEdit === true) && {
                key: "2-1-2",
                label: t("TEI_EditView") as string,
                onClick: () => {
                  handleModalSetView()
                  setTypeModalView("Edit")
                }
              },
              hasPerDelete === true && {
                key: "2-1-3",
                label: t("TEI_DeleteView") as string,
                onClick: () => {
                  handleModalSetView()
                  setTypeModalView("Del")
                }
              }
            ].filter((item) => {
              return Boolean(item)
            }) as MenuProps["items"]
          },
          hasPerAssignPer === true && {
            key: "2-3",
            label: t("TEI_SetPermissionView"),
            className: ultilities?.showSetting === false ? "custom-hidden" : "",
            onClick: handleModalPermission
          }
        ].filter((x: any) => {
          return !x?.className?.includes("custom-hidden")
        }) as any
      }
    ]
  }, [
    t,
    listView,
    hasPerAdd,
    hasPerEdit,
    hasPerDelete,
    hasPerAssignPer,
    ultilities?.showSetting,
    handleModalSetView,
    handleModalPermission
  ])

  const searchToolbar = useMemo(() => {
    if (isShowSearch === false) {
      return []
    }

    return [
      {
        template: (
          <TextInputNoCtrl
            callback={(val: any) => {
              setSearchTerm(val ?? "")
            }}
            value={searchTerm}
            width={250}
            placeholder={t("Search")}
            isChangeValueOnEnter
          />
        ),
        position: "left"
      }
    ]
  }, [isShowSearch, searchTerm, t])

  const extensionToolbar = useMemo(() => {
    if (!isSHowUltilities) {
      return []
    }

    return [
      ...(ultilities?.template ?? []),
      {
        template: (
          <div className="d-flex align-items-center" title={t("Tbl_Print")}>
            {printApi && (
              <PrintComponent
                ref={printRef}
                showTitle={false}
                windowSize={windowSize}
                containerDropDown={document.body}
                isDisabled={isStringNullOrEmpty(_rowsSelected?.[0]?.id)}
                organization={{
                  address: organization?.address ?? "",
                  id: organization?.id,
                  name: organization?.name ?? organization?.text
                }}
                isLoadOnInit={printApi?.isLoadOnInit ?? true}
                optionalFields={printApi?.optionalField}
                defaultNameTemplate={stateId}
                uploadFileApi={printApi.uploadFileApi}
                printApi={printApi.printDocumentApi}
                exportApi={printApi.exportApi}
                getListBoxGeneralSettingApi={printApi.getListBoxApi}
                deleteGeneralSettingApi={printApi.deleteGeneralSettingApi}
                updateGeneralSettingApi={printApi.updateGeneralSettingApi}
                formatNumber={{
                  decimalSeparator:
                    setupAcc?.number?.decimalSeparator ?? format?.decimalSeparator,
                  thousandSeparator:
                    setupAcc?.number?.thousandSeparator ?? format?.thousandSeparator,
                  colorNegative:
                    setupAcc?.number?.colorNegative ?? format?.colorNegative,
                  prefixNegative:
                    setupAcc?.number?.prefixNegative ?? format?.prefix,
                  suffixNegative:
                    setupAcc?.number?.suffixNegative ?? format?.suffix
                }}
                CDN_URL_VIEW={
                  processEnv?.REACT_APP_BASE_URL_CDN ?? CDN_URL_VIEW ?? ""
                }
                DOCUMENT_URL_VIEW={
                  printApi?.RENDER?.URL_API?.DOCUMENT_API ??
                  RENDER.URL_API.DOCUMENT_API
                }
                defaultOptionTypePrint={printApi.defaultPrintSetting}
                handlGetDataPrint={handlePrint}
              />
            )}
          </div>
        ),
        position: "Top",
        align: "right",
        visible: ultilities?.showPrint !== false && printApi
      },
      {
        template: (
          <div className="d-flex align-items-center" title={t("TEI_ListView")}>
            <Dropdown
              arrow={true}
              menu={{ items: itemsListView }}
              className="me-0"
              trigger={["click"]}
            >
              <Grid fontSize={16} color="#000000" />
            </Dropdown>
          </div>
        ),
        position: "Top",
        align: "right",
        visible: settingTable?.showView || stateId !== view
      }
    ]
  }, [
    isSHowUltilities,
    ultilities,
    t,
    printApi,
    windowSize,
    _rowsSelected,
    organization,
    stateId,
    setupAcc,
    format,
    processEnv?.REACT_APP_BASE_URL_CDN,
    RENDER.URL_API.DOCUMENT_API,
    handlePrint,
    itemsListView,
    view,
    settingTable?.showView
  ])

  const exportToolbar = useMemo(() => {
    if (!(isSHowUltilities && ultilities?.showExport !== false)) {
      return []
    }

    return [
      {
        template: (
          <div className="d-flex align-items-center" title={t("Tbl_Export_excel")}>
            {exportExcel?.templateExportAll ? (
              <Dropdown
                arrow={true}
                menu={{
                  items: [
                    {
                      key: "1",
                      type: "item",
                      label: (
                        <div
                          style={{ color: "#000000", fontWeight: 500 }}
                          onClick={handleModalExportExcel}
                        >
                          {t("Tbl_Export_excel_Filter") as string}
                        </div>
                      )
                    },
                    {
                      key: "2",
                      type: "item",
                      label: exportExcel.templateExportAll()
                    }
                  ]
                }}
                className="me-0"
                trigger={["click"]}
              >
                <ExportExcel fontSize={16} color="#000000" />
              </Dropdown>
            ) : (
              <ExportExcel
                onClick={handleModalExportExcel}
                fontSize={16}
                color="#000000"
              />
            )}
          </div>
        ),
        position: "Top",
        align: "right"
      }
    ]
  }, [isSHowUltilities, ultilities?.showExport, t, exportExcel, handleModalExportExcel])

  const helpToolbar = useMemo(() => {
    if (showHelp === false) {
      return []
    }

    return [
      {
        template: (
          <div className="d-flex align-items-center" title={t("Help")}>
            <HelpCircle
              fontSize={16}
              onClick={() => {
                HelpEventOpen(`${stateId}_External`)
              }}
            />
          </div>
        ),
        position: "Top",
        align: "right"
      }
    ]
  }, [showHelp, t, stateId])

  const toolbarItems = useMemo(() => {
    return [
      ...searchToolbar,
      ...(toolbarTemplate ?? []),
      ...extensionToolbar,
      ...exportToolbar,
      ...helpToolbar
    ]
  }, [searchToolbar, toolbarTemplate, extensionToolbar, exportToolbar, helpToolbar])
  ////#endregion

  const gridFormat = useMemo(() => {
    if (setupAcc) {
      return {
        thousandSeparator: setupAcc?.number?.thousandSeparator,
        decimalSeparator: setupAcc?.number?.decimalSeparator,
        decimalScale: setupAcc?.number?.quantity
      }
    }

    return (
      format ?? {
        decimalSeparator: configNumber.decimalSeparatorDisplay ?? ".",
        thousandSeparator: configNumber.thousandSeparatorDisplay ?? ",",
        decimalScale: configNumber?.quantity ?? 2
      }
    )
  }, [setupAcc, format])

  const selectedRowKeys = useMemo(() => {
    return (
      (dataSelected ? selected : _rowsSelected)
        ?.map((item: any) => {
          return item?.rowId ?? item?.id
        })
        ?.filter((item: any) => {
          return !isStringNullOrEmpty(item)
        }) ?? []
    )
  }, [dataSelected, selected, _rowsSelected])

  const _handleContextMenuClick = useCallback(
    (args: any) => {
      const rowData = args.rowInfo?.rowData
      if (!rowData) {
        return
      }

      setDataItem(rowData)

      switch (args.item.id) {
        case "VIEW_COMMENT":
          setWorkflowModal("comment")
          break
        case "VIEW_PROCESS":
          setWorkflowModal("diagram")
          break
        case "APPROVE_PROCESS":
          setWorkflowModal("approve")
          break
        case "RESET_PROCESS":
          if (apiWorkflow?.checkInitProcess) {
            messageBoxConfirmResetWorkflow(
              t,
              apiWorkflow?.initProcessApi,
              rowData,
              apiWorkflow.code,
              () => {
                apiWorkflow?.handleOnReset?.(rowData)
              }
            )
          }
          break
        default:
          break
      }
    },
    [apiWorkflow, t]
  )

  return <div className="es-grid-intf">
    <div style={{ padding: '0rem' }}>
      <GridComponent
        key={stateId}
        sortMultiple={true}
        loading={isLoading}
        lang={lang}
        locale={localeLanguage?.gridTable?.table}
        showToolbar={showToolbar}
        columns={[...headerColumns ?? []]}
        dataSource={dataSource ?? dataView?.Data ?? []}
        height={height}
        // @ts-ignore
        minHeight={height}
        groupAble={settingTable?.isGroup ?? false}
        groupColumns={settingTable?.isGroup ? groupColumns : undefined}
        groupSetting={settingTable?.isGroup ? {
          client: settingTable?.isGroupClient ?? false,
          hiddenColumnGroup: group?.groupSetting?.hiddenColumnGroup ?? settingTable?.hiddenColumnGroup ?? false,
          onGroup: (a) => {
            setGroupColumns(a?.columnGrouped ?? [])
          },
          showGroupIcon: group?.groupSetting?.showGroupIcon ?? settingTable?.showGroupIcon ?? true,
          unClearableLevel: group?.groupSetting?.unClearableLevel
        } : {}}
        expandable={{
          expandIconColumnIndex: settingTable?.tree_isTree ? 0 : 1
        }}
        // eslint-disable-next-line no-unused-vars
        onExpandClick={({ rowData, expandedKeys, key }) => {
          if (settingTable?.tree_isTree && settingTable?.tree_isGetParent && !(rowData?.children?.length > 0)) {
            if (onExpandClick) {
              onExpandClick(rowData, (a: any[]) => setDataView((old) => ({ ...old, Data: a })))
            } else {
              const _q = [...queryFilter]
              if (dataView.Tree?.tree_ParentField) {
                _q.push({ key: dataView.Tree?.tree_ParentField, value: rowData?.[dataView.Tree?.tree_ChildField], ope: '==', predicate: ';' })
              }
              renderData({
                id: view ?? stateId,
                processEnv,
                more1: {
                  columns,
                  currentPage,
                  dataSource,
                  dataView,
                  hasWorkflow,
                  paramToolbar,
                  productCode,
                  queryFilter: _q,
                  queryOrder,
                  querySelectDefault,
                  rowsPerPage,
                  searchTerm,
                  setDataView,
                  setIsLoading,
                  stateId,
                  setSumTotal
                },
                more_tree: {
                  parentId: rowData?.[dataView.Tree?.tree_ChildField]
                }
              })
            }
          }
          if (settingTable?.isGroup) {
            // => click sẽ load data của group
            //index của key group hiện tại
            const _ = groupColumns.findIndex((a) => a === rowData?.field)
            //key group tiếp theo
            const __ = groupColumns[_ + 1]
            renderData({
              id: view ?? stateId,
              processEnv,
              more1: {
                columns,
                currentPage,
                dataSource,
                dataView,
                hasWorkflow,
                paramToolbar,
                productCode,
                queryFilter,
                queryOrder,
                querySelectDefault,
                rowsPerPage,
                searchTerm,
                setDataView,
                setIsLoading,
                stateId,
                setSumTotal
              },
              more: {
                queryGroup: [
                  {
                    key: rowData?.field,
                    ope: '==',
                    value: rowData?.[rowData?.field] ?? '',
                    predicate: ';'
                  }
                ],
                fieldGroup: isNullOrUndefined(__) ? '' : `[${__}]`,
                lastLevel: isNullOrUndefined(__),
                id: key
              }
            })
          }
        }}
        next={() => {
          setCurrentPage((o) => o + 1)
        }}
        wrapSettings={{
          wrapMode: breakText ?? settingTable?.breakText
        }}
        infiniteScroll={infiniteScroll ?? false}
        pagination={allowPaging !== false ? {
          total: totalCount ?? dataView?.Total ?? 0,
          currentPage,
          pageSize: rowsPerPage,
          pageSizeOptions: pageSizeOptions ?? [20, 50, 100, 200, 500, 1000],
          onChange: (page: number, pagerSize: number) => {
            setCurrentPage(page)
            setRowsPerPage(pagerSize)
          },
          locale: localeLanguage?.gridTable?.pager,
          showTotal: (total: any, range: any) => `${range[0]}-${range[1]} / ${total} ${t ? t(localeLanguage?.gridTable?.pager?.items ?? t('items')) : 'items'}`
        } : false}
        // scroll height auto, không quá  window.innerHeight - 250 px
        toolbarItems={toolbarItems}
        recordDoubleClick={(args) => {
          if (handleDoubleContextMenuClick) {
            handleDoubleContextMenuClick(args)
          }
        }}
        format={gridFormat}
        allowResizing={allowResizing ?? true}
        summary={summary ?? settingTable?.showSum}
        rowClassName={rowClassName}
        showColumnChoose={showColumnChoose ?? true}
        contextMenuItems={canContextMenuItems}
        contextMenuClick={(args) => {
          if (handleContextMenuClick) {
            handleContextMenuClick(args)
            _handleContextMenuClick(args)
          }
        }}
        contextMenuOpen={contextMenuOpen}
        contextMenuHidden={listContextHide?.list ?? []}
        rowSelected={(args: IRowSelected) => {
          if (rowSelected) {
            rowSelected(args)
          }
          _setRowSelected(args.selected)
        }}
        allowFiltering={allowFiltering ?? true}
        allowSortering={allowSortering ?? true}
        onFilter={allowFilterClient === true ? undefined : (a) => {
          const remap = a?.map((item: any) => {
            if (headerColumns.some((x: ColumnTable) => x.field === item.field && (x.type === 'date' || x.type === 'datetime'))) {
              item.value = convertDateTimeRangeToString(item.value, operator[item.operator])
            }
            const _ = findItem(headerColumns, 'field', item.field)
            return {
              key: _.fieldOriginal,
              keyCode: _.fieldOriginal,
              value: item.value,
              ope: operator[item.operator],
              predicate: predicate[item.predicate]
            }
          }) ?? []
          setQueryFilter(remap)
        }}
        onSorter={(a: any) => {
          if (Array.isArray(a)) {
            setQueryOrder(a?.map((b) => ({ ...b, fieldOriginal: b?.column?.fieldOriginal })))
          } else if (isNullOrUndefined(a?.field)) {
            setQueryOrder([])
          } else {
            setQueryOrder([{ ...a, fieldOriginal: a?.column?.fieldOriginal }])
          }
        }}
        selectionSettings={{
          type: (selectionSetting?.isSelectMulti ?? isSelectMulti) ? 'multiple' : 'single',
          mode: (selectionSetting?.typeCheckbox ?? typeCheckbox) ?? undefined,
          columnWidth: selectionSetting?.width ?? 50,
          hideSelectAll: (selectionSetting?.hideSelectAll) ?? false,
          defaultSelectedRowKeys: selectedRowKeys,
          selectedRowKeys,
          getCheckboxProps: (record) => ({
            disabled: (selectionSetting?.disableChekbox && selectionSetting?.disableChekbox(record)) ?? false // thay điều kiện
          }),
          checkboxOnly: selectionSetting?.checkboxOnly ?? false
        }}
        rowSelection={rowSelection}
        editAble={false}
        t={t}
        dataSourceFilter={dataSourceFilter}
        onFilterClick={(column, callback) => {
          const opt = [
            { value: 'equal', label: t('Equal'), key: '==' },
            { value: 'greaterthan', label: t('Greater than'), key: '>' },
            { value: 'greaterthanorequal', label: t('Greater Than Or Equal'), key: '>=' },
            { value: 'lessthan', label: t('Less Than'), key: '<' },
            { value: 'lessthanorequal', label: t('Less Than Or Equal'), key: '<=' },
            { value: 'notequal', label: t('Not Equal'), key: '!=' }
          ]
          if (column.field === 'building') {
            callback(column.field, opt)
          }
        }}
        onChooseColumns={(props) => {
          setHeaderColumns(props.columns)
        }}
      />
    </div>
    {openModalPermission && <ModalPermissionView
      viewId={stateId}
      windowSize={windowSize}
      openModal={openModalPermission}
      handleModal={handleModalPermission}
    />}
    {openModalSetView && <ModalComponentSetView
      handleModalOrder={handleModalSetView}
      openModalOrder={openModalSetView}
      typeModal={typeModalView ?? 'Edit'}
      setTypeModal={setTypeModalView}
      windowSize={windowSize}
      viewId={stateId}
      setLoadView={setLoadView}
      initAbility={initAbility}
      thisView={typeModalView === 'Add' ? stateId : view}
      t={t}
    />}
    {showHelp !== false && <GuidSidebar stateId={''} t={t} disableGuide />}
    {isSHowUltilities && !(ultilities?.showExport === false) && openModalExportExcel && <ExportExcelComponent

      stateid={stateId}
      openModal={openModalExportExcel}
      dataItem={{
        ...(exportExcel?.para ?? paraJson),
        isExport: 1,
        title: exportExcel?.item?.textTitle ?? document.title,
        nameFile: exportExcel?.item?.nameFile ?? document.title,
        subTitle: exportExcel?.item?.textSubtitle ?? (!isNullOrUndefined(dateRange) ? `${t('From date')} ${convertDate(dateRange?.[0])} ${t('to date')} ${convertDate(dateRange?.[1])}` : undefined)
      }}
      dataOption={exportExcel?.dataSource}
      handleModal={handleModalExportExcel}
      typeModal={'ExportExcel'}
      windowSize={windowSize}
      columns={exportExcel?.columnsExport ?? headerColumns.filter(x => x.field !== 'selection_column' && x.showInColumnChoose !== false)}
      url={ultilities?.urlExport}
      t={t}
    />}

    {hasWorkflow && workflowModal !== "" && <WorkflowModal
      type={workflowModal}
      setType={setWorkflowModal}
      data={{
        ...dataItem,
        productCode,
        resourceCode: code_screen
      }}
      listData={[]}
      t={t}
      editCommentApi={apiWorkflow?.editCommentApi}
      checkInitProcess={apiWorkflow?.checkInitProcess}
      getProcessApi={apiWorkflow?.getProcessApi}
      approveProcessApi={apiWorkflow?.approveProcessApi}
      approveMultiProcessApi={apiWorkflow?.approveMultiProcessApi}
      checkInitComment={apiWorkflow?.checkInitComment}
      getCommentPagingApi={apiWorkflow?.getCommentPagingApi}
      addCommentApi={apiWorkflow?.addCommentApi}
      deleteCommentApi={apiWorkflow?.deleteCommentApi}
      pagingUserApi={apiWorkflow?.getUserCorePagingApi}
      uploadFileApi={apiWorkflow?.uploadFileApi}
      CDN_URL_VIEW={processEnv?.REACT_APP_BASE_URL_CDN ?? CDN_URL_VIEW ?? ""}
      token={getToken() || ""}
      saveUrl={`${processEnv?.REACT_APP_BASE_URL ?? BASE_URL}/api/file/upload-mutil`}
      approverId={apiWorkflow?.approverId}
      approverName={apiWorkflow?.approverName}
      onApproveCompleted={apiWorkflow?.onApproveCompleted}
      pagingEmployeeApi={apiWorkflow?.pagingEmployeeApi}
    />}
  </div>
})