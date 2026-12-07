'use client';
import { useRef, useState } from 'react';

type Item = { src: string; alt: string; nav: string; caption: string };

export default function Gallery({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const open = (n: number) => { setI(n); dialog.current?.showModal(); };
  const step = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <>
      <ul className="grid">
        {items.map((it, n) => (
          <li key={it.src}>
            <button type="button" onClick={() => open(n)}>
              <img src={it.src} alt={it.alt} loading="lazy" />
              <span>{it.nav}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Artwork viewer"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <figure>
          <img key={i} src={items[i].src} alt={items[i].alt} />
          <figcaption aria-live="polite">{items[i].caption}</figcaption>
        </figure>
        <div className="controls">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          <button type="button" onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </>
  );
}
