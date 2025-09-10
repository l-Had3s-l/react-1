import React, { Component } from 'react';
import Header from './components/header';
import Song from './components/song';
import './App.css';

class App extends Component {
  componentDidMount() {
    console.log('✅ La aplicación se ha cargado correctamente.');
  }

  render() {
    const songs = [
      { title: 'Caminos de Fuego', artist: 'Luz Interna', duration: '3:45' },
      { title: 'Ecos del Silencio', artist: 'Aurora Boreal', duration: '4:12' },
      { title: 'Ritmo Lunar', artist: 'Sonido Cósmico', duration: '2:58' }
    ];

    return (
      <div className="app-container">
        <Header />
        <div className="song-list">
          {songs.map((song, index) => (
            <Song
              key={index}
              title={song.title}
              artist={song.artist}
              duration={song.duration}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default App;

