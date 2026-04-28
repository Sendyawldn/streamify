import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { read, listRelated } from './api-media.js';
import MediaPlayer from './MediaPlayer';
import RelatedMedia from './RelatedMedia';

export default function PlayMedia() {
  const [media, setMedia] = useState({});
  const [relatedMedia, setRelatedMedia] = useState([]);
  const { mediaId } = useParams();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ mediaId: mediaId }, signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        setMedia(data);
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [mediaId]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    listRelated({ mediaId: mediaId }, signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        setRelatedMedia(data);
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [mediaId]);


  return (
    <div style={styles.container}>
      <div style={styles.main}>
        <MediaPlayer src={'/api/media/video/' + media._id} />
        <h2 style={styles.title}>{media.title}</h2>
        <div style={styles.stats}>
          <span>{media.views} views</span>
          <span> • </span>
          <span>{media.genre}</span>
        </div>
        <p style={styles.description}>{media.description}</p>
        <p style={styles.postedBy}>Uploaded by: {media.postedBy ? media.postedBy.name : 'Unknown'}</p>
      </div>
      <div style={styles.sidebar}>
        <h3 style={styles.sidebarTitle}>Up Next</h3>
        <RelatedMedia media={relatedMedia} />
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', gap: 20, maxWidth: 1200, margin: '40px auto', padding: '0 20px', flexWrap: 'wrap' },
  main: { flex: '1 1 65%', backgroundColor: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
  sidebar: { flex: '1 1 30%', minWidth: 250 },
  title: { marginTop: 15, fontSize: 24, color: '#333' },
  stats: { fontSize: 14, color: '#666', borderBottom: '1px solid #eee', paddingBottom: 10, marginBottom: 15 },
  description: { fontSize: 16, lineHeight: 1.5, color: '#444' },
  postedBy: { fontSize: 14, fontStyle: 'italic', color: '#777', marginTop: 10 },
  sidebarTitle: { marginTop: 0, paddingBottom: 10, borderBottom: '1px solid #ddd' }
};
