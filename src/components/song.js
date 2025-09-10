import React, { Component } from 'react';

class Song extends Component {
  render() {
    const { title, artist, duration } = this.props;
    return (
      <div className="song-card">
        <h2>{title}</h2>
        <p><strong>Artista:</strong> {artist}</p>
        <p><strong>Duración:</strong> {duration}</p>
      </div>
    );
  }
}

export default Song;
