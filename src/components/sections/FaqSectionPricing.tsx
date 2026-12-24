"use client";

import { useRef, useState } from "react";
import FaqItem from "@/components/ui/FaqItem";
import { useFaq } from "@/hooks/useFaq";
import "@/styles/faq.css";

const faqs = [
  {
    question: "What does the monthly price include?",
    answer:
      "The EMR, your plan's features, free AI scribe minutes, OCR pages, storage and training. Extra doctors, staff and top-ups are charged only if used.",
  },
  {
    question: "Is GST included?",
    answer: "No. 18% GST is added at checkout and shown before you pay.",
  },
  {
    question: "What happens after I pay?",
    answer:
      "Your workspace is created straight away with a checklist to add your team, pick templates, book training and run your first AI-assisted consultation.",
  },
  {
    question: "What if I use more AI scribe minutes?",
    answer:
      "Top up at ₹249 for 60 minutes or ₹399 for 120 minutes. Value and Pro can add unlimited minutes for ₹999.",
  },
];

export default function FaqSectionPricing() {
  const ref = useRef<HTMLDivElement>(null);
  useFaq(ref);

  // Track which FAQ index is currently open (-1 = none)
  const [openIndex, setOpenIndex] = useState<number>(-1);

  const handleToggle = (index: number) => {
    // If clicking the same item, close it; otherwise open the new one
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="merged-section pt-5 pb-5" id="section-13" ref={ref}>
      <section className="faq" aria-labelledby="sec13-t">
        <div className="intro" style={{ textAlign: "left" }}>
          <h2 id="sec13-t">Questions before you buy</h2>
          <p>Find Answers to Your Most Common Questions Here</p>
        </div>

        <div className="list" id="sec13-list">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`item${openIndex === i ? " open" : ""}`}
              onClick={() => handleToggle(i)}
            >
              <FaqItem n={i + 1} question={f.question} answer={f.answer} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}