/* eslint-disable no-unused-vars */
import React, { Fragment, useMemo } from 'react'
import { GridComponent } from 'es-grid-template'
import { ColumnsTable } from 'es-grid-template/lib/grid-component/type'
import { configNumber, typeDecimal } from '../../func'
import { Download, Eye } from 'becoxy-icons'
import { CDN_URL_VIEW } from '../../ultility/request'
import axios from 'axios'
import { CommandItem } from 'rc-master-ui/es/table/interface'

interface Iprop {
  listFile: string
  height: any
  t: any
  command?: CommandItem[]
  commandClick?: (item: any, data: any[]) => void
}

const TabAttachFile = (props: Iprop) => {
  const {
    listFile, height, t, command, commandClick: cmdClick
  } = props
  
  const sizeTemplate = (props: any) => {
    const size = (props.value ?? 0) / (1024 ** 2)
    return (
      <Fragment>
        {size.toFixed(2)} MB
      </Fragment>
    )
  }
  const _ = (Array.isArray(JSON.parse(listFile)) ? JSON.parse(listFile) : [])?.map((a: any) => ({
    id: a?.id ?? a?.Id,
    name: a?.name ?? a?.Name,
    path: a?.path ?? a?.Path,
    size: a?.size ?? a?.Size,
    status: a?.status ?? a?.Status,
    title: a?.title ?? a?.Title,
    type: a?.type ?? a?.Type,
    virtualPath: a?.virtualPath ?? a?.VirtualPath
  }))

  const downloadFile = async (path: string, fileName: string) => {
    const url = `${CDN_URL_VIEW}/${path}`
    try {
      const response = await axios.get(url, { responseType: 'blob' })
      const dataUrl = URL.createObjectURL(new Blob([response.data]))

      const a = document.createElement('a')
      a.href = dataUrl
      a.download = fileName
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch (error) {
      console.error('Error downloading file:', error)
    }
  }


  const commandClick = (item: any) => {
    if (item.id === 'DOWNLOAD') {
      downloadFile(item.rowData?.path, item.rowData?.name)
    }
    if (cmdClick) {
      cmdClick(item, _)
    }

  }

  const commandList: CommandItem[] = useMemo(() => {
    return [
      { id: 'DOWNLOAD', icon: <Download fontSize={16} />, tooltip: t("Download"), title: '' },
      ...(command ?? [])
    ]
  }, [command])

  const headerColumns: ColumnsTable<any> = [
    {
      headerText: "STT",
      field: "#",
      align: 'center',
      fixed: 'left',
      width: 70
    },
    {
      field: 'title',
      type: 'string',
      headerText: t('Title')
    },
    {
      field: 'name',
      headerText: t('File name')
    },
    {
      field: 'size',
      headerText: t('Size'),
      template: sizeTemplate
    },
    {
      field: 'command',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      textAlign: 'center',
      visible: true,
      fixedType: 'right',
      commandItems: commandList
    }
  ]

  return (
    <Fragment>
      <GridComponent
        key={'parent'}
        rowKey={'id'}
        dataSource={_}
        columns={headerColumns ?? []}
        height={height}
        commandClick={commandClick}
        selectionSettings={{
          checkboxOnly: false,
          type: 'single',
          mode: 'checkbox'
        }}
        editAble={true}
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
      />
    </Fragment>
  )
}

export default TabAttachFile