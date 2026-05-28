import React from 'react';

const TITLE_MAX_LENGTH = 50;
const BODY_MIN_LENGTH = 10;
const TITLE_REQUIRED_MESSAGE = 'Judul catatan wajib diisi';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // TODO [Basic] kelola nilai title sebagai controlled input.
      title: '',

      // TODO [Basic] kelola nilai body sebagai controlled textarea.
      body: '',
      errorMessage: '',
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    // TODO [Basic] update state dengan nilai event.target.value.
    // TODO [Skilled] batasi judul maksimal 50 karakter dan tampilkan peringatan saat sisa karakter < 10.
    console.warn('[TODO] Handle title change', event.target.value);

    const title = event.target.value;

    if (title.length <= TITLE_MAX_LENGTH) {
      this.setState({ title });
    }
  }

  onBodyChangeEventHandler(event) {
    // TODO [Basic] update state body agar textarea menjadi controlled component.
    console.warn('[TODO] Handle body change', event.target.value);

    this.setState({
      body: event.target.value,
      errorMessage: '',
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    console.warn('[TODO] Submit note', this.state);

    const { title, body } = this.state;
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle) {
      this.setState({ errorMessage: TITLE_REQUIRED_MESSAGE });
      return;
    }

    // TODO [Advanced] tolak submit ketika body kurang dari 10 karakter dan tampilkan pesan error.
    if (trimmedBody.length < BODY_MIN_LENGTH) {
      this.setState({
        errorMessage: `Isi catatan minimal harus ${BODY_MIN_LENGTH} karakter`,
      });
      return;
    }

    // TODO [Basic] panggil props.addNote dengan data title & body dari state, lalu reset form.
    this.props.addNote({
      title: trimmedTitle,
      body: trimmedBody,
    });

    this.setState({
      title: '',
      body: '',
      errorMessage: '',
    });
  }

  render() {
    const { title, body, errorMessage } = this.state;

    // TODO [Skilled] hitung sisa karakter jika menerapkan limit 50 karakter.
    const remainingChars = TITLE_MAX_LENGTH - title.length;
    const counterClassName = [
      'note-input__title__char-limit',
      remainingChars < 10 ? 'note-input__title__char-limit--warn' : '',
    ].filter(Boolean).join(' ');

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* TODO [Advanced] tampilkan pesan error menggunakan elemen dengan class note-input__feedback--error. */}
        {errorMessage && (
          <p className="note-input__feedback note-input__feedback--error">
            {errorMessage}
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* TODO [Skilled] tampilkan sisa karakter secara dinamis ketika limit judul diterapkan */}
          <p
            className={counterClassName}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={title}
            onChange={this.onTitleChangeEventHandler}
            maxLength={TITLE_MAX_LENGTH}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
