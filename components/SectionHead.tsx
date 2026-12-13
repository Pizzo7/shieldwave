import Reveal from "./Reveal";

export default function SectionHead({ tag, title, text }: { tag: string; title: string; text?: string }) {
  return (
    <Reveal className="head">
      <span className="tag">{tag}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
