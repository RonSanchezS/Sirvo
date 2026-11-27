"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export type StoryPhoto = { src: string; alt: string };
export type StoryItem = { title: string; text?: string; icon?: React.ReactNode; photo: number };

// Una historia en momentos. En escritorio el título y la foto quedan fijos a la izquierda y la foto cambia con un
// fundido según el momento que se lee; en móvil cada foto va arriba de su momento. Sin JavaScript se ve la primera
// foto y todos los textos. No hay carrusel automático: la foto cambia solo cuando el lector avanza.
export function Story({
  headingId,
  heading,
  photos,
  items,
  compact,
}: {
  headingId: string;
  heading: string;
  photos: StoryPhoto[];
  items: StoryItem[];
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // El momento activo es el que cruza la franja del medio de la pantalla.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const shown = items[active].photo;

  return (
    <div className={compact ? "story story--compact" : "story"}>
      <div className="story__sticky">
        <h2 id={headingId}>{heading}</h2>
        <div className="story__stage">
          {photos.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 60rem) 45vw, 100vw"
              className={i === shown ? "is-on" : undefined}
            />
          ))}
          <span className="story__count" aria-hidden="true">
            {active + 1} / {items.length}
          </span>
        </div>
      </div>
      <ol className="story__list">
        {items.map((it, i) => (
          <li
            key={it.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className={i === active ? "story__item is-active" : "story__item"}
          >
            {/* en móvil la foto se muestra una vez, antes del primer momento que la usa */}
            {(i === 0 || items[i - 1].photo !== it.photo) && (
              <div className="story__inline">
                <Image src={photos[it.photo].src} alt={photos[it.photo].alt} fill sizes="100vw" />
              </div>
            )}
            {it.icon}
            <h3>{it.title}</h3>
            {it.text && <p>{it.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
