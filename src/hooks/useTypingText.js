import { useEffect, useState } from "react";

export function useTypingText(items) {
  const [itemIndex, setItemIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentItem = items[itemIndex];
    const isComplete = text === currentItem;
    const isEmpty = text === "";
    let delay = isDeleting ? 45 : 85;

    if (isComplete && !isDeleting) delay = 1200;
    if (isEmpty && isDeleting) delay = 260;

    const timer = window.setTimeout(() => {
      if (isComplete && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (isEmpty && isDeleting) {
        setIsDeleting(false);
        setItemIndex((index) => (index + 1) % items.length);
        return;
      }

      setText(currentItem.slice(0, text.length + (isDeleting ? -1 : 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isDeleting, itemIndex, items, text]);

  return text;
}
