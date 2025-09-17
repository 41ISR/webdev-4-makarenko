import React, { useState, useEffect } from 'react';
import TrackList from './components/TrackList';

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

function App() {
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalDuration, setTotalDuration] = useState(0);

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

                const totalMs = trackData.reduce((sum, track) => sum + track.duration_ms, 0);
                setTotalDuration(totalMs);
    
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
            <div id="statsContainer" className="stats">
                <p>Всего треков: {tracks.length}</p>
                <p>Общая длительность: {formatDuration(totalDuration)}</p>
            </div>
            <TrackList tracks={tracks} />
        </>
    );
}

export default App;