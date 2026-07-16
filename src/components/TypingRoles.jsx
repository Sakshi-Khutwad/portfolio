import { roles } from "../data/portfolio";
import { useTypingText } from "../hooks/useTypingText";

export default function TypingRoles() {
  const text = useTypingText(roles);

  return (
    <p className="typing-role" aria-label={roles.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="typing-cursor" aria-hidden="true" />
    </p>
  );
}
