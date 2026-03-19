import { MemoryGame } from "@/components/MemoryGame";

export default function Home() {
  return (
    <main className="page">
      <section className="container">
        <h1 className="title">神経衰弱ゲーム</h1>
        <p className="description">
          カードを2枚ずつめくって、同じ絵文字をそろえましょう。
        </p>
        <MemoryGame />
      </section>
    </main>
  );
}
