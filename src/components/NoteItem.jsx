import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text, keyword) {
  const normalizedKeyword = keyword.trim();

  if (!normalizedKeyword) {
    return text;
  }

  const pattern = new RegExp(`(${escapeRegExp(normalizedKeyword)})`, 'gi');

  return text.split(pattern).map((part, index) => {
    if (part.toLowerCase() === normalizedKeyword.toLowerCase()) {
      return <mark key={`${part}-${index}`}>{part}</mark>;
    }

    return part;
  });
}

function NoteItem({ note, onDelete, onArchive, searchKeyword = '' }) {
  const archiveButtonLabel = note.archived ? 'Pindahkan' : 'Arsipkan';
  const onDeleteButtonClick = () => {
    // TODO [Basic] panggil onDelete dengan id catatan.
    console.warn('[TODO] Delete note', note.id);
    onDelete(note.id);
  };

  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* TODO [Basic] tampilkan judul catatan menggunakan note.title */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(note.title, searchKeyword)}
        </h3>
        {/* TODO [Basic] gunakan util showFormattedDate untuk menampilkan tanggal dibuat. */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>
        {/* TODO [Basic] tampilkan isi catatan dari note.body */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(note.body, searchKeyword)}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* TODO [Skilled] pecah tombol aksi menjadi komponen terpisah bernama `NoteActionButton` dengan menerima props `variant` dan `onClick` */}
        <NoteActionButton
          variant="delete"
          onClick={onDeleteButtonClick}
        >
          Delete
        </NoteActionButton>
        {/* TODO [Advanced] implementasikan tombol arsip untuk fitur mengarsipkan catatan */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
        >
          {archiveButtonLabel}
        </NoteActionButton>
      </div>
    </div>
  );
}

export { highlightText };
export default NoteItem;
