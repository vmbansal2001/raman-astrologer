"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { RamShalakhaReading } from "@/lib/types";
import { RAM_GRID, moveRamFocus, ramReadingOrder } from "@/lib/ram-shalakha";
import { SunMark } from "./icons";

export function RamShalakha({ readings }: { readings: RamShalakhaReading[] }) {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const result = useRef<HTMLHeadingElement>(null);
  const reading =
    selected === null
      ? undefined
      : readings.find((item) => item.order === ramReadingOrder(selected));
  const ready =
    readings.length === 9 &&
    Array.from({ length: 9 }, (_, order) =>
      readings.some(
        (item) => item.order === order && item.verse && item.meaning,
      ),
    ).every(Boolean);

  useEffect(() => {
    if (selected !== null) result.current?.focus();
  }, [selected]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (
      ![
        "ArrowRight",
        "ArrowLeft",
        "ArrowDown",
        "ArrowUp",
        "Home",
        "End",
      ].includes(event.key)
    )
      return;
    event.preventDefault();
    const next = moveRamFocus(index, event.key, event.ctrlKey || event.metaKey);
    setActive(next);
    cells.current[next]?.focus();
  }
  function reset() {
    setSelected(null);
    setActive(0);
    cells.current[0]?.focus();
  }

  return (
    <section
      id="ram-shalakha"
      className="ram-shalakha"
      aria-label="Ram Shalakha devotional chart"
    >
      <div className="tool-intro">
        <span className="eyebrow">PAUSE. REFLECT. CHOOSE.</span>
        <h2>
          A moment with <em>Shri Ram.</em>
        </h2>
        <p>
          Hold one question in mind, then choose a letter in the chart. There is
          no need to type or share your question.
        </p>
      </div>
      {!ready ? (
        <p className="editorial-note">
          The readings are being updated. Please return shortly to use the
          chart.
        </p>
      ) : (
        <>
          <p id="ram-grid-help" className="ram-grid-help">
            Use the arrow keys to move and Enter or Space to choose. On a small
            screen, scroll the chart sideways to see all columns.
          </p>
          <div className="ram-grid-scroll">
            <div
              className="ram-grid"
              role="grid"
              aria-label="Shri Ram Shalakha, fifteen rows and fifteen columns"
              aria-describedby="ram-grid-help"
              aria-rowcount={15}
              aria-colcount={15}
            >
              {RAM_GRID.map((row, rowIndex) => (
                <div role="row" key={rowIndex}>
                  {row.map((letter, column) => {
                    const index = rowIndex * 15 + column;
                    return (
                      <div
                        role="gridcell"
                        key={index}
                        aria-selected={selected === index}
                      >
                        <button
                          type="button"
                          lang="hi"
                          aria-label={`${letter}, पंक्ति ${rowIndex + 1}, स्तम्भ ${column + 1}`}
                          tabIndex={active === index ? 0 : -1}
                          ref={(element) => {
                            cells.current[index] = element;
                          }}
                          onFocus={() => setActive(index)}
                          onKeyDown={(event) => navigate(event, index)}
                          onClick={() => setSelected(index)}
                        >
                          {letter}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          {reading && (
            <div className="ram-reading" aria-live="polite">
              <SunMark className="ram-reading-mark" />
              <span className="eyebrow">YOUR CHAUPAI</span>
              <h3 tabIndex={-1} ref={result}>
                {reading.title}
              </h3>
              <blockquote lang="hi">{reading.verse}</blockquote>
              <h4>Meaning</h4>
              <p>{reading.meaning}</p>
              <h4>A thought to carry with you</h4>
              <p>{reading.reflection}</p>
              <button
                className="button button-outline"
                type="button"
                onClick={reset}
              >
                Return to the chart
              </button>
            </div>
          )}
          <p className="name-editorial-note">
            Ram Shalakha is a traditional devotional practice for reflection.
            Its readings offer spiritual perspective rather than a guaranteed
            prediction.
          </p>
        </>
      )}
    </section>
  );
}
