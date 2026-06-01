function QuoteForm({
  formData,
  handleChange,
  handleSubmit
}) {

  return (
    <form
      className="quote-form"
      onSubmit={handleSubmit}
    >

      <input
        className="quote-input"
        type="text"
        name="text"
        placeholder="Enter quote"
        value={formData.text}
        onChange={handleChange}
      />

      <input
        className="quote-input"
        type="text"
        name="author"
        placeholder="Author"
        value={formData.author}
        onChange={handleChange}
      />

      <button
        className="quote-button"
        type="submit"
      >
        Add Quote
      </button>

    </form>
  );
}

export default QuoteForm;