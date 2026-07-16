/**
 * Marquee – Infinite horizontal scrolling strip of tech pills.
 * Pure CSS animation, pauses on hover, duplicated items for seamless loop.
 */

export default function Marquee({ techs }) {
  /* Duplicate the array so the second copy slides in seamlessly */
  const doubled = [...techs, ...techs];

  return (
    <div
      className="marquee-wrap"
      aria-label="Technologies ticker"
      role="marquee"
    >
      <div className="marquee-track">
        {doubled.map((tech, i) => (
          <span className="marquee-pill" key={`${tech.name}-${i}`}>
            <img
              className="marquee-pill__icon"
              src={tech.icon}
              alt=""
              width="14"
              height="14"
              loading="lazy"
            />
            <span className="marquee-pill__label">{tech.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
