import React from "react"
export const ContentChild = (props: {
  content: any
  t: any
  titleChild: any
  stateChildId: any
  index: any
  windowSize: any
}) => {
  const { content
  } = props
  return <div className="position-relative">
    {content instanceof Function ? content() : content}
  </div>
}