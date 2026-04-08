import { IFDataExportExcelSetting } from "../type"

const defaultStyleExportSetting: IFDataExportExcelSetting = {
  title: {
    color: '#000000',
    backgroundColor: '#ffffff',
    fontFamily: 'Times New Roman',
    fontSize: 18,
    row: 2,
    bold: true,
    italic: false,
    underline: false
  },
  subtitle: {
    color: '#000000',
    backgroundColor: '#ffffff',
    fontFamily: 'Times New Roman',
    fontSize: 12,
    row: 3,
    bold: false,
    italic: true,
    underline: false
  },
  header: {
    color: "#000000",
    backgroundColor: "#ffe0cc",
    fontFamily: 'Times New Roman',
    fontSize: 14,
    row: 5,
    bold: true,
    italic: false,
    underline: false
  },
  group1: {
    color: "#000000",
    backgroundColor: "#bfbfbf",
    fontFamily: 'Times New Roman',
    fontSize: 12,
    bold: true,
    italic: false,
    underline: false
  },
  group2: {
    color: "#000000",
    backgroundColor: "#d9d9d9",
    fontFamily: 'Times New Roman',
    fontSize: 12,
    bold: true,
    italic: false,
    underline: false
  },
  group3: {
    color: "#000000",
    backgroundColor: "#f2f2f2",
    fontFamily: 'Times New Roman',
    fontSize: 12,
    bold: true,
    italic: false,
    underline: false
  },
  content: {
    color: "#000000",
    backgroundColor: '#ffffff',
    fontFamily: 'Times New Roman',
    fontSize: 11,
    bold: false,
    italic: false,
    underline: false
  },
  summary: {
    color: "#000000",
    backgroundColor: '#ffe0cc',
    fontFamily: 'Times New Roman',
    fontSize: 12,
    bold: true,
    italic: false,
    underline: false
  }
}

export default defaultStyleExportSetting