"use client";

import { useMemo, useState } from "react";
import { Card } from "./Card";

const CARD_SYMBOLS = ["🍎", "🚗", "🐱", "⚽"];

export type GameCard = {
  id: number;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
};

function shuffleCards(symbols: string[]): GameCard[] {
  const duplicated = [...symbols, ...symbols];

  return duplicated
    .map((symbol, index) => ({
      id: index + 1,
      symbol,
      isFlipped: false,
      isMatched: false
    }))
    .sort(() => Math.random() - 0.5)
    .map((card, index) => ({ ...card, id: index + 1 }));
}

export function MemoryGame() {
  const initialCards = useMemo(() => shuffleCards(CARD_SYMBOLS), []);
  const [cards, setCards] = useState<GameCard[]>(initialCards);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  const isCleared = cards.every((card) => card.isMatched);

  const handleCardClick = (id: number) => {
    if (isChecking) return;
    if (flippedIds.length === 2) return;

    const selected = cards.find((card) => card.id === id);
    if (!selected || selected.isFlipped || selected.isMatched) return;

    const updatedCards = cards.map((card) =>
      card.id === id ? { ...card, isFlipped: true } : card
    );

    const updatedFlippedIds = [...flippedIds, id];

    setCards(updatedCards);
    setFlippedIds(updatedFlippedIds);

    if (updatedFlippedIds.length < 2) {
      return;
    }

    setIsChecking(true);

    const [firstId, secondId] = updatedFlippedIds;
    const firstCard = updatedCards.find((card) => card.id === firstId);
    const secondCard = updatedCards.find((card) => card.id === secondId);

    if (!firstCard || !secondCard) {
      setIsChecking(false);
      setFlippedIds([]);
      return;
    }

    if (firstCard.symbol === secondCard.symbol) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === firstId || card.id === secondId
            ? { ...card, isMatched: true }
            : card
        )
      );
      setFlippedIds([]);
      setIsChecking(false);
      return;
    }

    setTimeout(() => {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === firstId || card.id === secondId
            ? { ...card, isFlipped: false }
            : card
        )
      );
      setFlippedIds([]);
      setIsChecking(false);
    }, 700);
  };

  const handleReset = () => {
    setCards(shuffleCards(CARD_SYMBOLS));
    setFlippedIds([]);
    setIsChecking(false);
  };

  return (
    <div>
      <div className="board">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            disabled={isChecking}
            onClick={handleCardClick}
          />
        ))}
      </div>

      {isCleared && (
        <p className="clear-message">🎉 クリア！すべてのカードがそろいました。</p>
      )}

      <button type="button" className="reset-button" onClick={handleReset}>
        リセット
      </button>
    </div>
  );
}
