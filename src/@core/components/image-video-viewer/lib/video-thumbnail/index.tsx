import React, { useRef, useState} from "react"
import ReactPlayer from "react-player"
import {Play} from "becoxy-icons"

type Props  =  {
  videoUrl: string

}
const VideoThumbnail = (props: Props) => {

  const  {videoUrl} = props

  const playerRef: any = useRef(null)
  const canvasRef: any = useRef(null)
  const [thumbnail, setThumbnail] = useState('')

  const captureThumbnail = () => {
    const player = playerRef.current.getInternalPlayer() // Access the internal player
    const canvas = canvasRef.current

    if (player && canvas && player instanceof HTMLVideoElement) {

      player.currentTime = 0.3
      // const canvas = document.createElement('canvas')

      const context = canvas.getContext('2d')
      canvas.width = player.videoWidth
      // canvas.height = player.videoHeight
      canvas.height = player.videoWidth

      // Draw the current video frame onto the canvas
      context.drawImage(player, 0, 0, canvas.width, canvas.height)

      // Convert the canvas content to a data URL (image)
      const thumbnailUrl = canvas.toDataURL('image/png')
      setThumbnail(thumbnailUrl)
    } else {
      console.error('Video element not available or not a valid HTMLVideoElement')
    }
  }

  return (

    <div className={'h-100 w-100'} style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {videoUrl && (
        <ReactPlayer
          ref={playerRef}
          url={videoUrl}
          width="100%"
          height="100%"
          controls={false}
          muted={true}
          playing={false}
          onSeek={() => setTimeout(captureThumbnail, 500)}

        />
      )}
      <canvas ref={canvasRef} style={{ display: 'none' }} />  {/* Hidden canvas */}
      {thumbnail && <img src={thumbnail} alt="Video Thumbnail" style={{ marginTop: '10px', width: '100%' }} />}

      <div style={{position: 'absolute', backgroundColor: 'rgba(0, 0, 0, 0.6)', borderRadius: '100%', padding: 6, display:'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Play color={'#fff'} fontSize={18} />
      </div>

    </div>

  )
}

export default VideoThumbnail
