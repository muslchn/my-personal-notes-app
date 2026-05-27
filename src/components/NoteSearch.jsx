import React from 'react';

function NoteSearch({ searchKeyword, onSearch }) {
  return (
    <div className="note-search" data-testid="note-search">
      <input
        type="text"
        placeholder="Cari catatan ..."
        value={searchKeyword}
        onChange={(event) => onSearch(event.target.value)}
        data-testid="note-search-input"
      />
      {searchKeyword && (
        <button
          className="note-search__clear"
          type="button"
          onClick={() => onSearch('')}
          aria-label="Bersihkan pencarian"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default NoteSearch;
