import React from 'react';

function PlayButton({ onClick, label = 'PLAY', disabled = false }) {
  return (
    <button
      type="button"
      className="play-button"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default PlayButton;
