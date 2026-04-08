import { Fragment } from "react"
import avatarDefault from '@src/assets/images/avatars/avatar-blank.png'
import { CDN_URL_VIEW } from "@src/domain/constants"
import { statusTemplate } from "@src/utility/Common"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"

const pictureTemplate = (props: any) => {
  const img: string | null | undefined = props.image
  return (
    <Fragment>
      {img === null || img === undefined || img === "" ? (
        <img src={avatarDefault} width={50} alt={''} />
      ) : (
        <>
          {img.startsWith("http") ? (
            <img src={img} width={80} alt={''} />
          ) : (
            <img
              alt={''}
              src={`${CDN_URL_VIEW}/${img}`}
              width={80}
              onError={(event: any) => {
                event.target.src = ""
              }}
            />
          )}
        </>
      )}
    </Fragment>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    headerText: "Logo",
    field: 'image',
    visible: true,
    textAlign: 'center',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    template: pictureTemplate
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "bankCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150
  },
  {
    isPrimaryKey: true,
    field: 'shortName',
    headerText: "Short name",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "bankName",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 400,
    maxWidth: 400,
    minWidth: 400
  },
  {
    isPrimaryKey: true,
    field: 'englishName',
    headerText: "International name",
    visible: true,
    clipMode: "EllipsisWithTooltip",
    width: 400,
    maxWidth: 400,
    minWidth: 400
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    clipMode: "EllipsisWithTooltip",
    template: statusTemplate,
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true
  }
]