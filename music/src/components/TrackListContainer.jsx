import React, { useState, useEffect } from 'react';
import TrackItem from './TrackItem';
import './Track.css';

const API_URL = 'https://kitek.ktkv.dev/songs.json';

function TrackListContainer() {
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                
                const trackData = data.map(item => item.track);
                setTracks(trackData);
            } catch (err) {
                console.error("Failed to fetch tracks:", err.message);
                setError("Не удалось загрузить данные. Попробуйте еще раз.");
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return <p className="loading">Загрузка плейлиста...</p>;
    }
    if (error) {
        return <p className="error">{error}</p>;
    }

    return (
        <>
            {tracks.map((track, index) => (
                <TrackItem key={track.id} track={track} index={index} />
            ))}
        </>
    );
}

export default TrackListContainer;