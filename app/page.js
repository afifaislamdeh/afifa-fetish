import { slides, comparison } from './slides';
import Gallery from './gallery';

export default function Page() {
  const [opening, ...chapters] = slides;
  const gallery = slides.map((s, i) => ({ src: `/img/art${i + 1}.jpg`, alt: s.alt, nav: s.nav, caption: s.caption }));

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <nav aria-label="Chapters">
        {slides.map((s, i) => <a key={s.nav} href={`#slide-${i + 1}`}>{s.nav}</a>)}
        <a href="#comparison">Comparison</a>
        <a href="#gallery">Gallery</a>
      </nav>

      <main>
        <header id="slide-1" className="hero">
          <img src="/img/art1.jpg" alt={opening.alt} />
          <div className="hero-map" style={{ backgroundImage: 'url(/img/map1.jpg)' }} aria-hidden="true" />
          <div className="hero-text">
            <h1>{opening.title}</h1>
            <p>{opening.text[0]}</p>
            <p className="author">{opening.caption}</p>
            <a className="start" href="#slide-2">Start exploring</a>
          </div>
        </header>

        {chapters.map((s, i) => {
          const n = i + 2;
          return (
            <section key={n} id={`slide-${n}`} className="chapter">
              <div className="stage">
                <figure className="art">
                  <img src={`/img/art${n}.jpg`} alt={s.alt} loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              </div>
              <article>
                <h2>{s.title}</h2>
                {s.text.map((t) => <p key={t}>{t}</p>)}
                {s.list && (
                  <>
                    <h3>{s.listTitle}</h3>
                    <dl>
                      {s.list.map(([term, def]) => (
                        <div key={def}>
                          {term && <dt>{term}</dt>}
                          <dd>{def}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
                {s.note && <aside><h3>Important note</h3><p>{s.note}</p></aside>}
                <figure className="map">
                  <img src={`/img/map${n}.jpg`} alt={`Map: ${s.place}`} loading="lazy" />
                  <figcaption>{s.place}</figcaption>
                </figure>
              </article>
            </section>
          );
        })}

        <section id="comparison" className="wide">
          <h2>Three cases side by side</h2>
          <div className="scroll" tabIndex={0} role="region" aria-label="Case comparison table">
            <table>
              <thead>
                <tr><td />{comparison.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {comparison.rows.map(([head, ...cells]) => (
                  <tr key={head}>
                    <th scope="row">{head}</th>
                    {cells.map((c) => <td key={c}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gallery" className="wide">
          <h2>Gallery</h2>
          <Gallery items={gallery} />
          {/* required by the OpenStreetMap licence wherever the map images are shown */}
          <p className="credit">
            Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>
          </p>
        </section>
      </main>
    </>
  );
}
