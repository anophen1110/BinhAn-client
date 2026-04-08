import React, { useEffect, useState, useRef, useMemo, useCallback } from "react"
import {
  configNumber,
  convertDateTimeRangeToString,
  findItem,
  isBoolean,
  isNullOrUndefined,
  isNumber,
  isObjEmpty,
  isStringNullOrEmpty,
  useDebounce
} from "../../func"

import { IExternalInterface } from "../../interface"
import { operator, predicate } from "../../ultility/any/constantOperator"
import { ColumnTable, GridComponent } from "es-grid-template"

import TextInputNoCtrl from "../../libs/input-no-control/input-text"
import { IRowSelected } from "../../ultility/any/ITableGrid"

import { getStorage, lang, localeLanguage, renderData } from "./func"

export const ExternalInterfaceChild = (props: IExternalInterface) => {

  const {
    toolbarTemplate,
    paramToolbar,
    currentPageDefault,
    infiniteScroll,
    queryOrderDefault,
    rowsPerPageDefault,
    isShowSearch,
    settingTb,
    queryKeyDataView,
    isSelectMulti,
    canContextMenuItems,
    selectionSetting,
    allowFiltering,
    allowSortering,
    handleContextMenuClick,
    rowSelected,
    dataSourceFilter,
    listContextHide,
    querySelectDefault,
    t,
    contextMenuOpen,
    stateId,
    viewIdTable,
    height,
    dataSelected,
    showColumnChoose,
    typeCheckbox,
    format,
    rowSelection,
    setupAcc,
    dataSource,
    columns,
    totalCount,
    pageSizeOptions,
    handleDoubleContextMenuClick,
    allowResizing,
    summary,
    allowFilterClient,
    rowClassName,
    showToolbar,
    allowPaging,
    checkInit,
    checkInitSub,
    callback,
    onDataChange,
    group,
    processEnv
  } = props

  const { storageSearchTerm, storageQueryFilter } = getStorage(stateId)

  const timeoutRef = useRef<any>(null)

  const [isLoading, setIsLoading] = useState(false)

  const [dataView, setDataView] = useState<{
    Data: any[],
    Total: number,
    Tree?: any
  }>({
    Data: [],
    Total: 0,
    Tree: {}
  })

  const [currentPage, setCurrentPage] = useState(currentPageDefault ?? 1)
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageDefault ?? 200)

  const [searchTerm, setSearchTerm] = useState(storageSearchTerm ?? "")

  const [queryOrder, setQueryOrder] = useState(queryOrderDefault ?? [])
  const [queryFilter, setQueryFilter] = useState<any[]>(storageQueryFilter ?? [])

  const [groupColumns, setGroupColumns] = useState<string[]>([])
  const [headerColumns, setHeaderColumns] = useState<any>()

  const [sumTotal, setSumTotal] = useState<any>({})

  const keyword = useDebounce(searchTerm, 500)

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

  const selectedKeys = useMemo(() => {

    const data = dataSelected ? selected : _rowsSelected

    return data
      ?.map((item: any) => item?.rowId ?? item?.id)
      ?.filter((item: any) => !isStringNullOrEmpty(item))

  }, [dataSelected, selected, _rowsSelected])

  const fetchData = useCallback(() => {

    renderData({
      id: stateId,
      processEnv,
      more1: {
        columns,
        currentPage,
        dataSource,
        dataView,
        hasWorkflow: false,
        paramToolbar,
        productCode: "",
        queryFilter,
        queryOrder,
        querySelectDefault,
        rowsPerPage,
        searchTerm,
        setDataView,
        setIsLoading,
        stateId,
        callback,
        setSumTotal
      }
    })

  }, [
    columns,
    currentPage,
    dataSource,
    dataView,
    paramToolbar,
    queryFilter,
    queryOrder,
    querySelectDefault,
    rowsPerPage,
    searchTerm,
    stateId,
    callback,
    processEnv
  ])

  const debounceFetch = useCallback(() => {

    clearTimeout(timeoutRef.current)

    timeoutRef.current = setTimeout(() => {
      fetchData()
    }, 200)

  }, [fetchData])

  useEffect(() => {
    setHeaderColumns(columns)
  }, [columns])

  useEffect(() => {
    debounceFetch()
  }, [
    keyword,
    currentPage,
    queryFilter,
    queryOrder,
    rowsPerPage,
    viewIdTable,
    stateId,
    ...(queryKeyDataView ?? [])
  ])

  const reload = useCallback((_check: any) => {

    if (
      !isNullOrUndefined(_check) &&
      ((isNumber(_check) && _check === 0) || (isBoolean(_check) && _check))
    ) {
      debounceFetch()
    }

  }, [debounceFetch])

  useEffect(() => reload(checkInit), [checkInit])
  useEffect(() => reload(checkInitSub?.checkInit1), [checkInitSub?.checkInit1])
  useEffect(() => reload(checkInitSub?.checkInit2), [checkInitSub?.checkInit2])
  useEffect(() => reload(checkInitSub?.checkInit3), [checkInitSub?.checkInit3])
  useEffect(() => reload(checkInitSub?.checkInit4), [checkInitSub?.checkInit4])
  useEffect(() => reload(checkInitSub?.checkInit5), [checkInitSub?.checkInit5])
  useEffect(() => reload(checkInitSub?.checkInit6), [checkInitSub?.checkInit6])
  useEffect(() => reload(checkInitSub?.checkInit7), [checkInitSub?.checkInit7])
  useEffect(() => reload(checkInitSub?.checkInit8), [checkInitSub?.checkInit8])
  useEffect(() => reload(checkInitSub?.checkInit9), [checkInitSub?.checkInit9])
  useEffect(() => reload(checkInitSub?.checkInit10), [checkInitSub?.checkInit10])

  useEffect(() => {

    const _sumTotal = { ...(sumTotal ?? {}) }

    const _column = headerColumns ?? []

    if (_column.length > 0 && !isObjEmpty(_sumTotal)) {

      if (settingTb?.showSum && settingTb?.showSumTotal !== false) {

        setHeaderColumns((prev: any) => {
          return prev.map((pr: any) => {

            const total = _sumTotal?.[pr?.field ?? ""]

            if (!total) {
              return pr
            }

            return {
              ...pr,
              summaryTemplate: () => total
            }

          })
        })

      }

    }

  }, [sumTotal, headerColumns, settingTb])

  useEffect(() => {

    if (onDataChange) {

      onDataChange(
        dataView.Data,
        (a: any[]) => setDataView((old) => ({ ...old, Data: a }))
      )

    }

  }, [dataView.Data, onDataChange])

  const searchToolbar = useMemo(() => {

    if (isShowSearch === false) {
      return []
    }

    return [
      {
        template: (
          <TextInputNoCtrl
            callback={(val: any) => setSearchTerm(val ?? "")}
            width={250}
            placeholder={t("Search")}
            isChangeValueOnEnter
          />
        ),
        position: "left"
      }
    ]

  }, [isShowSearch, t])

  const handleNextPage = useCallback(() => {
    setCurrentPage((o: any) => o + 1)
  }, [])

  const handleSorter = useCallback((a: any) => {

    if (Array.isArray(a)) {
      setQueryOrder(a?.map((b) => ({ ...b, fieldOriginal: b?.column?.fieldOriginal })))
    } else if (isNullOrUndefined(a?.field)) {
      setQueryOrder([])
    } else {
      setQueryOrder([{ ...a, fieldOriginal: a?.column?.fieldOriginal }])
    }

  }, [])

  const handleFilter = useCallback((a: any) => {

    const remap = a?.map((item: any) => {

      if (headerColumns.some((x: ColumnTable) => x.field === item.field && (x.type === "date" || x.type === "datetime"))) {

        item.value = convertDateTimeRangeToString(item.value, operator[item.operator])

      }

      const col = findItem(headerColumns, "field", item.field)

      return {
        key: col.fieldOriginal,
        keyCode: col.fieldOriginal,
        value: item.value,
        ope: operator[item.operator],
        predicate: predicate[item.predicate]
      }

    }) ?? []

    setQueryFilter(remap)

  }, [headerColumns])

  return (

    <div className="position-relative">

      <div style={{ padding: "0rem" }}>

        <GridComponent

          key={stateId}

          sortMultiple={true}

          loading={isLoading}

          lang={lang}

          locale={localeLanguage?.gridTable?.table}

          showToolbar={showToolbar}

          columns={headerColumns ?? []}

          dataSource={dataSource ?? dataView?.Data ?? []}

          height={height}

          minHeight={height}

          groupAble={settingTb?.isGroup ?? false}

          groupColumns={settingTb?.isGroup ? groupColumns : []}

          groupSetting={settingTb?.isGroup ? {

            client: settingTb?.isGroupClient ?? false,

            hiddenColumnGroup:
              group?.groupSetting?.hiddenColumnGroup ??
              settingTb?.hiddenColumnGroup ??
              false,

            onGroup: (a) => {
              setGroupColumns(a?.columnGrouped ?? [])
            },

            showGroupIcon:
              group?.groupSetting?.showGroupIcon ??
              settingTb?.showGroupIcon ??
              true,

            unClearableLevel: group?.groupSetting?.unClearableLevel

          } : {}}

          expandable={{ expandIconColumnIndex: 0 }}

          next={handleNextPage}

          infiniteScroll={settingTb?.infiniteScroll ?? infiniteScroll ?? false}

          pagination={allowPaging !== false ? {

            total: totalCount ?? dataView?.Total ?? 0,

            pageSize: rowsPerPage,

            currentPage,

            pageSizeOptions: pageSizeOptions ?? [20, 50, 100, 200, 500, 1000],

            onChange: (page: number, pagerSize: number) => {

              setCurrentPage(page)

              setRowsPerPage(pagerSize)

            },

            locale: localeLanguage?.gridTable?.pager,

            showTotal: (total: any, range: any) => `${range[0]}-${range[1]} / ${total} ${t ? t(localeLanguage?.gridTable?.pager?.items ?? "items") : "items"}`
          } : false}

          toolbarItems={[...searchToolbar, ...(toolbarTemplate ?? [])]}

          recordDoubleClick={(args) => {
            handleDoubleContextMenuClick?.(args)
          }}

          format={setupAcc ? {

            thousandSeparator: setupAcc?.number?.thousandSeparator,
            decimalSeparator: setupAcc?.number?.decimalSeparator,
            decimalScale: setupAcc?.number?.quantity

          } : format ?? {

            decimalSeparator: configNumber.decimalSeparatorDisplay ?? ".",
            thousandSeparator: configNumber.thousandSeparatorDisplay ?? ",",
            decimalScale: configNumber?.quantity ?? 2

          }}

          allowFiltering={allowFiltering ?? true}

          allowSortering={allowSortering ?? true}

          allowResizing={allowResizing ?? true}

          summary={summary ?? settingTb?.showSum}

          rowClassName={rowClassName}

          showColumnChoose={showColumnChoose ?? true}

          contextMenuItems={canContextMenuItems}

          contextMenuClick={(args) => handleContextMenuClick?.(args)}

          contextMenuOpen={contextMenuOpen}

          contextMenuHidden={listContextHide?.list ?? []}

          rowSelected={(args: IRowSelected) => {

            rowSelected?.(args)

            _setRowSelected(args.selected)

          }}

          selectionSettings={{

            type: (selectionSetting?.isSelectMulti ?? isSelectMulti) ? "multiple" : "single",

            mode: (selectionSetting?.typeCheckbox ?? typeCheckbox) ?? undefined,

            columnWidth: selectionSetting?.width ?? 50,

            hideSelectAll: selectionSetting?.hideSelectAll ?? false,

            defaultSelectedRowKeys: selectedKeys,

            selectedRowKeys: selectedKeys,

            getCheckboxProps: (record) => ({

              disabled:
                (selectionSetting?.disableChekbox &&
                  selectionSetting?.disableChekbox(record)) ?? false

            })

          }}

          showEmptyText={false}

          editAble={false}

          rowSelection={rowSelection}

          t={t}

          dataSourceFilter={dataSourceFilter}

          onFilter={allowFilterClient === true ? undefined : handleFilter}

          onSorter={handleSorter}

        />

      </div>

    </div>

  )

}