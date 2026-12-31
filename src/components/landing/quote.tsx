"use client";

import { useEffect, useState } from 'react';

const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  },
  {
    text: "Walking on water and developing software from a specification are easy if both are frozen.",
    author: "Edward V. Berard"
  },
  {
    text: "There are two ways of constructing a software design: One way is to make it so simple that there are obviously no deficiencies, and the other way is to make it so complicated that there are no obvious deficiencies.",
    author: "C.A.R. Hoare"
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds"
  },
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler"
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson"
  },
  {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra"
  },
  {
    text: "Testing shows the presence, not the absence of bugs.",
    author: "Edsger W. Dijkstra"
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson"
  },
  {
    text: "Controlling complexity is the essence of computer programming.",
    author: "Brian W. Kernighan"
  },
  {
    text: "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    author: "Brian W. Kernighan"
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck"
  },
  {
    text: "One of my most productive days was throwing away 1,000 lines of code.",
    author: "Ken Thompson"
  },
  {
    text: "The function of good software is to make the complex appear to be simple.",
    author: "Grady Booch"
  },
  {
    text: "Premature optimization is the root of all evil.",
    author: "Donald Knuth"
  },
  {
    text: "The most dangerous phrase in the language is, 'We've always done it this way.'",
    author: "Grace Hopper"
  }
];

export default function Quote() {
  const [quote, setQuote] = useState<{ text: string; author: string } | null>(null);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  if (!quote) {
    return <div className="h-20 mt-16 md:mt-20" />; // Placeholder for layout shift
  }

  return (
    <div className="mt-16 md:mt-20 max-w-3xl">
      <blockquote className="border-l-2 border-primary pl-4 italic text-foreground/70">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <p className="mt-2 text-right text-sm font-medium text-foreground/50">
        &mdash; {quote.author}
      </p>
    </div>
  );
}
