import React from 'react';
import TrackItem from './TrackItem';
import './Track.css';

function TrackList({ tracks }) {
    return (
        <>
            {tracks.map((track, index) => (
                <TrackItem key={track.id} track={track} index={index} />
            ))}
        </>
    );
}

export default TrackList;