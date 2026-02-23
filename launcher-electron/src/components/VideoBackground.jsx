import React from 'react';

const VIDEO_SRC = 'img/elfavideo.mp4';

function VideoBackground() {
  return (
    <div className="video-background-wrapper">
      <video
        className="background-video"
        autoPlay
        muted
        playsInline
        loop
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="background-overlay" aria-hidden />
    </div>
  );
}

export default VideoBackground;
