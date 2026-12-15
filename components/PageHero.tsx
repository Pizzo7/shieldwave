export default function PageHero({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <span className="tag">{tag}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </header>
  );
}
