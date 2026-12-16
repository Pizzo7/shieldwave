export default function PageHero({ title, text }: { tag?: string; title: string; text: string }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <h1 className="fade-up" style={{ ["--d" as string]: "80ms" }}>{title}</h1>
        <p className="fade-up" style={{ ["--d" as string]: "160ms" }}>{text}</p>
      </div>
    </header>
  );
}
