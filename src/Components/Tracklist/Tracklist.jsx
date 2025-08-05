import React from "react";
import Track from "../Track/Track.jsx";
import styles from "./Tracklist.module.css";

function Tracklist(props) {
    return (
      <div className={styles.TrackList}>
        {/* <!-- You will add a map method that renders a set of Track components  --> */}
      {props.userSearchResult.map(track => {
        return (
          <Track key={track.id} track={track} isRemoval={props.isRemoval} onAdd={props.onAdd} onRemove={props.onRemove} />
        )
      })}
      </div>
    );
}

export default Tracklist;