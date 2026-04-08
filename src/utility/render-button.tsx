import classNames from "classnames"
import { SubmitErrorHandler, SubmitHandler } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { Button } from "reactstrap"

type IFProps = {
  checkInit?: boolean
  /*eslint-disable*/
  handClose?: any // sự kiện đóng modal
  handleSubmit: (onValid: SubmitHandler<any>, onInvalid?: SubmitErrorHandler<any> | undefined) => (e?: React.BaseSyntheticEvent) => Promise<void> // hàm xử lý submit của react-hook-form
  onSubmit: (data: any, isClose?: boolean) => void // hàm submit dữ liệu
  isView?: boolean // check có muốn hiển thị  nút không
  hasWorkflow?: boolean // check có quy trình không
  setValue?: any
}

export const ModalButtonSubmit = ({ checkInit, handleSubmit, onSubmit, handClose, isView = false, setValue, hasWorkflow }: IFProps) => {
  const { t } = useTranslation()

  return (
    <div
      className="d-flex justify-content-end p-1"
      style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
    >
      <Button
        disabled={!checkInit}
        className={classNames('update-btn update-todo-item me-1', { 'd-none': !hasWorkflow })}
        color="primary"
        onClick={() => {
          setValue('isTransferProcess', true)
          handleSubmit((a) => onSubmit(a, true))()
        }}>
        {t('SaveAndApproval')}
      </Button>
      <Button color="primary" onClick={() => { handleSubmit(a => onSubmit(a, false))() }} disabled={!checkInit} className={classNames('me-1', { 'd-none': isView })}>
        {t("Save and Add")}
      </Button>
      <Button color="primary" outline onClick={() => { handleSubmit(a => onSubmit(a, true))() }} disabled={!checkInit}>
        {t("Save and Close")}
      </Button>
      {handClose && <Button color="secondary" className="ms-1" outline onClick={handClose} disabled={!checkInit}>
        {t("Close")}
      </Button>}
    </div>
  )
}
