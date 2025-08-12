import React, { useState } from 'react';
import styles from './App.module.css';
import SearchResults from "../SearchResults/SearchResults.jsx";
import Playlist from '../Playlist/Playlist.jsx';
import SearchBar from '../SearchBar/Searchbar.jsx';
import { Spotify } from '../../util/Spotify/Spotify.js';

function App() {

  const [playlistName, setPlaylistName] = useState("Example Playlist Name");

  const [playlistTracks, setPlaylistTracks] = useState([]);

  const [searchResults, setSearchResults] = useState([
    {
      name: "Example Name 1",
      artist: "Example Artist 1",
      album: "Example Album 1",
      id: 1
    }, 
    {
      name: "Example Name 2",
      artist: "Example Artist 2",
      album: "Example Album 2",
      id: 2
    }
  ]);

  function addTrack(track) {
    const existingTrack = playlistTracks.find((t) => t.id == track.id);
    const removeFromSearch = searchResults.filter((t) => t.id !== track.id);
    const newTrack = playlistTracks.concat(track);
    if (existingTrack) {
      console.log("Track already exists");
    } else {
      setPlaylistTracks(newTrack);
      setSearchResults(removeFromSearch);
    }
  }

  function removeTrack(track) {
    const existingTrack = playlistTracks.filter((t) => t.id !== track.id);
    setPlaylistTracks(existingTrack);
    const alreadyInSearch = searchResults.some((t) => t.id === track.id);
    if (!alreadyInSearch) {
      setSearchResults([track, ...searchResults]);
    }
  }

  function updatePlaylistName(name) {
    setPlaylistName(name);
  }

  function savePlaylist() {
    const trackURIs = playlistTracks.map((t) => t.uri);
    Spotify.savePlaylist(playlistName, trackURIs).then(() => {
      updatePlaylistName("New Playlist");
      setPlaylistTracks([]);
    });
  }

  function search(term) {
    Spotify.search(term).then(result => setSearchResults(result));
    console.log(term);
  }

  return ( 
    <>
      <div>
        <h1>Ja<span className={styles.purplemmm}>mmm</span>ing</h1>
        <div className={styles.App}>
          {/* <!-- Add a SearchBar component --> */}
          <SearchBar onSearch={search} />
          <div className={styles['App-playlist']}>
            {/* <!-- Add a SearchResults component --> */}
            <SearchResults userSearchResult={searchResults} onAdd={addTrack} />
            {/* <!-- Add a Playlist component --> */}
            <Playlist 
              playlistName={playlistName}
              playlistTracks={playlistTracks}
              onRemove={removeTrack}
              onNameChange={updatePlaylistName}
              onSave={savePlaylist}
            />
          </div>
        </div>
      </div>  
    </>
  );
}

export default App
