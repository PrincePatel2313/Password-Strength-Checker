function SuggestionBox({ suggestions }) {

  return (

    <div className="suggestion-box">

      <h3>Suggestions</h3>

      {
        suggestions.length === 0 ? (

          <p className="strong-text">

            Your password is strong 🔐

          </p>

        ) : (

          <ul>

            {
              suggestions.map((item, index) => (

                <li key={index}>
                  {item}
                </li>
              ))
            }

          </ul>
        )
      }

    </div>
  );
}

export default SuggestionBox;