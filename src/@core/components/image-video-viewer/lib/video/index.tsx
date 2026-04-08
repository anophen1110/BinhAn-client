import React, {Fragment, useRef} from "react"
import ReactPlayer from "react-player"

type Props  =  {
  videoUrl: string
  controls?: boolean
  playing?: boolean
}
const VideoReact = (props: Props) => {

  const  {videoUrl, controls = true, playing = true} = props

  const playerRef: any = useRef(null)

  return (

    <Fragment>
      {videoUrl && (
        <ReactPlayer
          ref={playerRef}
          url={videoUrl}
          width="100%"
          height="100%"
          controls={controls}
          // onReady={captureThumbnail}  // Capture when the player is ready
          playing={playing}

        />
      )}

    </Fragment>

  )
}

export default VideoReact
