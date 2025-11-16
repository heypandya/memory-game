export function Card({ index, card, onClick }) {
  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""}
        ${card.isMatched ? "matched" : ""} `}
      onClick={() => onClick(card)}
      id={index}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  );
}
