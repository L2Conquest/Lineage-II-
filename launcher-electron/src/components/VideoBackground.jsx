import React from 'react';

const VIDEO_SRC = 'img/elfavideo.mp4';

function VideoBackground() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden drag-region">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        loop
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div
        className="absolute inset-0 pointer-events-none bg-overlay-video"
        aria-hidden
      />
    </div>
  );
}

export default VideoBackground;
