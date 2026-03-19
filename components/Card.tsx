import type { GameCard } from "./MemoryGame";

type CardProps = {
  card: GameCard;
  disabled: boolean;
  onClick: (id: number) => void;
};

export function Card({ card, disabled, onClick }: CardProps) {
  const isOpen = card.isMatched || card.isFlipped;

  return (
    <button
      type="button"
      className={`card ${isOpen ? "card-open" : ""}`}
      onClick={() => onClick(card.id)}
      disabled={disabled || card.isMatched}
      aria-label={isOpen ? `${card.symbol} のカード` : "裏向きのカード"}
    >
      <span className="card-text">{isOpen ? card.symbol : "?"}</span>
    </button>
  );
}
