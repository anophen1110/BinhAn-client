import { sizeTemplate } from "@src/utility/Common"

const commandDownload: any = [{ type: 'Download', buttonOption: { cssClass: 'e-flat', iconCss: 'e-download e-icons' }, title: 'Download' }]

export const headerColumnsFileView = [
  {
    field: 'title',
    headerText: 'Title',
    width: "auto",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'name',
    headerText: 'File name',
    visible: true,
    width: "auto",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'size',
    headerText: 'Size',
    width: "13%",
    template: sizeTemplate
  },
  {
    headerText: 'Action',
    textAlign: "center",
    width: "11%",
    commands: commandDownload
  }
]