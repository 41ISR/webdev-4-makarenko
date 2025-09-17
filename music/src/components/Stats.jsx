import React, { useState, useEffect } from 'react';

const API_URL = 'https://kitek.ktkv.dev/songs.json';

const formatDuration = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num) => num.toString().padStart(2, '0');

    if (hours > 0) {
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }
    return `${pad(minutes)}:${pad(seconds)}`;
};

function Stats() {
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                const trackData = data.map(item => item.track);
                setTracks(trackData);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return <p>Загрузка...</p>;
    }

    const totalMs = tracks.reduce((sum, track) => sum + track.duration_ms, 0);

    return (
        <>
            <p>Всего треков: {tracks.length}</p>
            <p>Общая длительность: {formatDuration(totalMs)}</p>
        </>
    );
}

export default Stats;