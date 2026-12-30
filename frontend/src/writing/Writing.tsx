import { useId, useRef, useState } from "react";
import history from "./history.jpg";
import futures from "./speculative-futures.jpg";
import glove from "./power-glove.txt?raw";
import apparatus from "./apparatus.txt?raw";
import "./Writing.css";

const filters = ["All", "Writing", "Research", "Press & Features"];
const entries = [
  {
    category: "Writing",
    label: "Essay",
    title: "A Hand into the Future",
    credit: <>Technology &amp; Culture · History<br />In print as “Power Glove”</>,
    photo: history,
    alt: "The History volume beside the Power Glove spread",
    body: glove,
  },
  {
    category: "Writing",
    label: "Speculative fiction",
    title: "Anthropomorphic Apparatus and its Popularity with Humans.",
    credit: "Technology & Culture · Speculative Futures",
    photo: futures,
    alt: "The Speculative Futures volume and an illustration of the two masks",
    body: apparatus,
  },
  {
    category: "Research",
    label: "Research · arXiv preprint · December 2026",
    title: "Gaussian Process Emulator for Extragalactic Submillimeter Line Emission",
    credit: <>Patrick C. Breysse, Anthony R. Pullen, Rachel S. Somerville &amp; <strong>Cecilia Tipping</strong></>,
    url: "https://arxiv.org/abs/2612.35285",
  },
  {
    category: "Press & Features",
    label: "Press · The Daily Campus · May 2026",
    title: "SMU senior heads to Columbia University to develop educational video games",
    credit: "By Brian Contreras",
    url: "https://smudailycampus.com/1069478/news/smu-senior-heads-to-columbia-university-to-develop-educational-video-games/",
  },
];

export default function Writing() {
  const [filter, setFilter] = useState("All");
  const visible = entries.filter(item => filter === "All" || filter === item.category);

  return (
    <section className="work-section" id="writing" aria-labelledby="writing-title">
      <div className="writing-content">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / ON THE PAGE</p>
            <h2 id="writing-title">Writing, research &amp; press<span className="orange">.</span></h2>
          </div>
          <span className="brand-symbol" aria-hidden="true">✳</span>
        </div>
        <div className="work-toolbar"><div className="filters" role="group" aria-label="Filter publications">
          {filters.map(name => (
            <button key={name} type="button" aria-pressed={name === filter}
              onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
          <span className="mono" aria-live="polite">{String(visible.length).padStart(2, "0")} {visible.length === 1 ? "PIECE" : "PIECES"}</span>
        </div>
        <div className="writing-list">
        {visible.map(item => {
          const heading = (
            <span>
              <small>{item.label}</small>
              <span className="writing-title">{item.title}</span>
              {item.credit}
            </span>
          );
          return (
            <article key={item.title}>
              {item.url !== undefined ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {heading}<span aria-hidden="true">↗</span>
                </a>
              ) : (
                <EssayReader item={item}>{heading}</EssayReader>
              )}
            </article>
          );
        })}
        </div>
        <aside>
          For more personal essays and creative writing,{" "}
          <a href="https://substack.com/@cecilianicole" target="_blank" rel="noopener noreferrer">
            read my Substack <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

type Essay = Extract<(typeof entries)[number], { body: string }>;

function EssayReader({ item, children }: { item: Essay; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function open() {
    const reader = dialog.current;
    if (!reader) return;
    reader.showModal();
    reader.scrollTop = 0;
  }

  return (
    <>
      <button className="essay-card" type="button" aria-haspopup="dialog"
        aria-label={`Read essay: ${item.title}`} onClick={open}>
        <img src={item.photo} alt={item.alt} loading="lazy" width="720" height="960" />
        <span>{children}<span className="read">Read essay ↗</span></span>
      </button>
      <dialog ref={dialog} className="essay-reader" aria-labelledby={titleId}
        data-lenis-prevent=""
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <div>
          <div className="reader-bar">
            <small>{item.label}</small>
            <button type="button" className="close" aria-label="Close essay"
              onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div className="reader-copy">
            <h2 id={titleId}>{item.title}</h2>
            <div>{item.credit}</div>
            {item.body.trim().split("\n\n").map(text => <p key={text}>{text}</p>)}
          </div>
        </div>
      </dialog>
    </>
  );
}
