export default function SocialCard({ card, index }) {
  return (
    <a
      className={`social-card group ${card.className}`}
      href={card.href}
      target="_blank"
      rel="noreferrer"
      style={{ "--delay": `${index * -0.75}s` }}
      aria-label={`Visit ${card.title}`}
    >
      <span className="card-line" />
      <span className="card-eyebrow">
        {(Array.isArray(card.eyebrow) ? card.eyebrow : [card.eyebrow]).map(
          (line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ),
        )}
      </span>
      <strong>{card.title}</strong>
      <span className="card-copy">
        {card.copy.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </span>
      <span className="card-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
