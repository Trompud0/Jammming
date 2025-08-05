import React from "react";
import Tracklist from '../Tracklist/Tracklist.jsx';
import styles from './SearchResults.module.css';

function SearchResults(props) {
    return (
      <div className={styles.SearchResults}>
        {/* <!-- Add a TrackList component --> */}
        <Tracklist userSearchResult={props.userSearchResult} isRemoval={false} onAdd={props.onAdd} />
      </div>
        );
}

export default SearchResults;