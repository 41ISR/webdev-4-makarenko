import React from 'react';
import ReactDOM from 'react-dom/client';
import Stats from './components/Stats.jsx';
import TrackListContainer from './components/TrackListContainer.jsx';
import './index.css';

const statsContainer = document.getElementById('statsContainer');
const tracksContainer = document.getElementById('tracksContainer');

if (statsContainer) {
    ReactDOM.createRoot(statsContainer).render(
        <React.StrictMode>
            <Stats />
        </React.StrictMode>
    );
}

if (tracksContainer) {
    ReactDOM.createRoot(tracksContainer).render(
        <React.StrictMode>
            <TrackListContainer />
        </React.StrictMode>
    );
}