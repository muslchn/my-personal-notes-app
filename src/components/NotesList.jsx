import React from 'react';
import NoteItem from './NoteItem';

function getGroupKey(createdAt) {
  const date = new Date(createdAt);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');

  return `${year}-${month}`;
}

function formatGroupHeader(groupKey) {
  const [year, month] = groupKey.split('-');
  const date = new Date(Number(year), Number(month) - 1);

  return date.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });
}

function groupNotesByMonthYear(notes) {
  return notes.reduce((groups, note) => {
    const groupKey = getGroupKey(note.createdAt);

    return {
      ...groups,
      [groupKey]: [...(groups[groupKey] || []), note],
    };
  }, {});
}

function NotesList({
  notes,
  onDelete,
  onArchive,
  searchKeyword,
  dataTestId = 'notes-list',
}) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const groupedNotes = groupNotesByMonthYear(notes);

  return (
    <div className="notes-list notes-list--grouped" data-testid={dataTestId}>
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}
      {Object.entries(groupedNotes).map(([groupKey, groupedItems]) => (
        <section
          className="notes-group"
          data-testid={`${groupKey}-group`}
          key={groupKey}
        >
          <div className="notes-group__header">
            <h3 className="notes-group__title">
              {formatGroupHeader(groupKey)}
            </h3>
            <span
              className="notes-group__count"
              data-testid={`${groupKey}-group-count`}
            >
              {groupedItems.length} catatan
            </span>
          </div>
          <div className="notes-group__items">
            {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan. */}
            {/* TODO [Skilled] ekstrak tombol aksi menjadi komponen reusable agar dipakai NoteItem. */}
            {groupedItems.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;
