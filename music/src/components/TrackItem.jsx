import React from 'react';
import './Track.css';

function formatDuration(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function TrackItem({ track, index }) {
    const { 
        name, 
        album, 
        artists, 
        duration_ms, 
        popularity 
    } = track;
    const artistNames = artists.map(artist => artist.name).join(', ');
    const albumArt = album.images[2].url;

    return (
        <li className="track-item">
            <div className="track-number">{index + 1}</div>
            <div className="track-main">
                <img
                    src={albumArt}
                    alt={album.name}
                    className="album-art"
                    loading="lazy"
                />
                <div className="track-info">
                    <div className="track-name">{name}</div>
                    <div className="track-artists">{artistNames}</div>
                    <div className="track-album">{album.name}</div>
                </div>
            </div>
            <div class="track-meta">
                <div class="duration">{formatDuration(duration_ms)}</div>
                <div class="popularity">♪ {popularity}</div>
            </div>
        </li>
    );
}

export default TrackItem;