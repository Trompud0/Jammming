import React, {useState} from 'react';
import styles from "./SearchBar.module.css";

function SearchBar(props) {

  const [term, setTerm] = useState("");

  function passTerm() {
    props.onSearch(term);
  }

  function handleTermSearch(event) {
    setTerm(event.target.value);
  }

    return (
      <div className={styles.SearchBar}>
        <input placeholder="Enter A Song, Album, or Artist" onChange={handleTermSearch} />
        <button className={styles.SearchButton} onClick={passTerm}>
          SEARCH
        </button>
      </div>
    );
}

export default SearchBar;