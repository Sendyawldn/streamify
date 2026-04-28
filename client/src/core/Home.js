import React, { useState, useEffect } from 'react';
import { listPopular } from '../media/api-media.js';
import MediaList from '../media/MediaList';

export default function Home() {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    listPopular(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        setMedia(data);
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, []);

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Popular Videos</h2>
      <MediaList media={media} />
    </div>
  );
}

const styles = {
  card: { maxWidth: 1200, margin: '40px auto', padding: 20 },
  title: { textAlign: 'center', color: '#333', marginBottom: 20, fontSize: 32 }
};
