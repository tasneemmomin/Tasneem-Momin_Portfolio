import { useEffect, useRef, useState } from 'react';

export default function useTypewriter(words: string[], typeMs = 70, holdMs = 1800, deleteMs = 35) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const word = words[wordIndex % words.length];

    if (!deleting && text === word) {
      timer.current = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      const delay = deleting ? deleteMs : typeMs;
      timer.current = setTimeout(() => {
        const next = deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
        setText(next);
      }, delay);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [text, deleting, wordIndex, words, typeMs, holdMs, deleteMs]);

  return text;
}
