import React from 'react';

export default function MediaPlayer({ src }) {
  if (!src) return <div>Loading...</div>;

  return (
    <div style={styles.playerContainer}>
      <video 
        style={styles.video}
        controls
        controlsList="nodownload"
        autoPlay
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

const styles = {
  playerContainer: { width: '100%', backgroundColor: '#000', borderRadius: 8, overflow: 'hidden' },
  video: { width: '100%', height: 'auto', display: 'block' }
};
