import { detectMood }
from "../utils/detectMood";
function QuoteCard({
  quote,
  handleDelete,
  handleEdit,
  glowClass
}) {

  const mood = detectMood(quote.text);

  return (
    <div className={`quote-card ${glowClass}`}>

      <h3 className="quote-text">
        ❝ {quote.text} ❞
      </h3>

      <p className="quote-author">
        — {quote.author}
      </p>

      <p className="quote-mood">
        {mood}
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px"
        }}
      >

        <button
          className="delete-button"
          onClick={() => handleDelete(quote._id)}
        >
          Delete
        </button>

        <button
          className="edit-button"
          onClick={() => handleEdit(quote)}
        >
          Edit
        </button>

      </div>

    </div>
  );
}

export default QuoteCard;