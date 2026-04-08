import { X } from "becoxy-icons"
import React from "react"
export const headerTemplate = (onClick: any) => {
  return (
    <div className="todo-item-action d-flex align-items-center w-100">
      <X
        className="fw-normal mt-25 cursor-pointer ms-auto text-white"
        fontSize={30}
        onClick={onClick}
      />
    </div>
  )
}