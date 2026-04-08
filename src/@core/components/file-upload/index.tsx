import { useTranslation } from "react-i18next"
import { UPLOADFILE } from "@src/domain/constants"
import { CSSProperties, Fragment, useRef } from "react"
import { UploaderComponent } from "@syncfusion/ej2-react-inputs"
import { L10n, loadCldr } from "@syncfusion/ej2-base"
import styled from "styled-components"
import { notificationError } from '@components/notifications'
import { getToken } from "@src/infra/api/auth"

const UploadContainer = styled.div`
  .box-image-preview{
    position: relative;
    .action-reset {
      position: absolute;
      top: -8px;
      right: -8px;
      width: fit-content;
      height: fit-content;
    }
    .btn-reset {
      width: 20px;
      height: 20px;
      border-radius: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0;
    }
  }
`

const UploadStyle = styled.div`
  .e-upload {
    border-style: dashed;
    border-radius: 4px;

    .e-upload-files{
      display: none;
    }
  }
`

type Props = {
  name: string,
  labelSize?: any,
  errors?: any,
  height?: number,
  width?: number,
  callback?: any,
  isLabel?: boolean
  inLine?: boolean
  label?: string
  style?: CSSProperties
}

const FileUpload = ({ callback }: Props) => {
  // const { t } = useTranslation()

  const lag = window.localStorage.getItem('i18nextLng')
  const lang = lag ? lag : 'vi'
  loadCldr()
  L10n.load(require(`@public/assets/data/locales/${lang}.json`)) // load corresponding culture text

  const uploadObj: any = useRef(null)

  const asyncSettings: any = {
    saveUrl: UPLOADFILE.URL_API.UPLOAD_FILE_MULTI_API
  }

  const uploading = (args: any) => {
    (args.currentRequest as XMLHttpRequest).setRequestHeader("Authorization", `Bearer ${getToken()}`)
  }

  const onUploadSuccess = (args: any) => {
    const jsonUrl = args.e.currentTarget.response

    if (jsonUrl && JSON.parse(jsonUrl).status) {
      const infoFiles = JSON.parse(jsonUrl).infoFiles
      callback(infoFiles)
    } else {
      notificationError(t('UploadFail'))
    }
  }

  const uploadFailure = () => {
    notificationError(t('UploadFail'))
  }

  const { t } = useTranslation()

  return (
    <Fragment>
      <UploadContainer>
        <UploadStyle>
          <UploaderComponent
            id='fileUpload'
            locale={lang}
            allowedExtensions={'.doc, .docx, .xls, .xlsx, .pdf, .zip, .rar, .jpg, .jpeg, .png, .gif'}
            maxFileSize={15000000000}
            type='file'
            ref={uploadObj}
            multiple={true}
            autoUpload={true}
            asyncSettings={asyncSettings}
            uploading={uploading}
            failure={uploadFailure}
            success={(args: any) => onUploadSuccess(args)}
            showFileList
          />
        </UploadStyle>
      </UploadContainer>
    </Fragment>
  )

}

export default FileUpload