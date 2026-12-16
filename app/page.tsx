import { Fragment } from 'react';
import { slides, comparison, discussion, type Section } from './slides';
import Gallery from './gallery';

function NextButton({ href, children }: { href: string; children: string }) {
  return <a className="next" href={href}>{children}<span aria-hidden="true" /></a>;
}

function SectionBody({ heading, text, list, note }: Section) {
  return (
    <>
      {heading && <h3>{heading}</h3>}
      {text?.map((t) => <p key={t}>{t}</p>)}
      {list && (
        <dl>
          {list.map(([term, def]) => (
            <div key={term + def}>
              {term && <dt>{term}</dt>}
              <dd>{def}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <aside><h3>Note</h3><p>{note}</p></aside>}
    </>
  );
}

// formsubmit.co mails each submission; the random string stands in for the address, which stays out of this public repo
const SHARE_URL = 'https://formsubmit.co/73d3d0ff6868bf3d087720903f9fc8b2';

// the discussion slide sits after the third case study (slide 5)
const AFTER = 5;

export default function Page() {
  const [opening, ...chapters] = slides;
  const gallery = slides.map((s, i) => ({ src: `/img/art${i + 1}.jpg`, alt: s.alt, nav: s.nav, caption: s.caption }));

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <nav aria-label="Chapters">
        {slides.map((s, i) => (
          <Fragment key={s.nav}>
            <a href={`#slide-${i + 1}`}>{s.nav}</a>
            {i + 1 === AFTER && <a href="#discussion">Freudian reading</a>}
          </Fragment>
        ))}
        <a href="#comparison">Comparison</a>
        <a href="#gallery">Gallery</a>
        <a href="#share">Share</a>
      </nav>

      <main>
        <header id="slide-1" className="hero">
          <img src="/img/art1.jpg" alt={opening.alt} />
          <div className="hero-map" style={{ backgroundImage: 'url(/img/map1.jpg)' }} aria-hidden="true" />
          <div className="hero-text">
            <h1>{opening.title}</h1>
            <p>{opening.text?.[0]}</p>
            <p className="author">{opening.caption}</p>
            <a className="start" href="#slide-2">Start exploring</a>
          </div>
        </header>

        {chapters.map((s, i) => {
          const n = i + 2;
          return (
            <Fragment key={n}>
            <section id={`slide-${n}`} className="chapter">
              <div className="stage">
                <figure className="art">
                  <img src={`/img/art${n}.jpg`} alt={s.alt} loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              </div>
              <article>
                <h2>{s.title}</h2>
                {s.text?.map((t) => <p key={t}>{t}</p>)}
                {s.sections?.map((part, k) => <SectionBody key={k} {...part} />)}
                <figure className="map">
                  <img src={`/img/map${n}.jpg`} alt={`Map: ${s.place}`} loading="lazy" />
                  <figcaption>{s.place}</figcaption>
                </figure>
                {n === AFTER
                  ? <NextButton href="#discussion">Next: Freudian reading</NextButton>
                  : n < slides.length
                    ? <NextButton href={`#slide-${n + 1}`}>{`Next: ${slides[n].nav}`}</NextButton>
                    : <NextButton href="#comparison">Next: Comparison</NextButton>}
              </article>
            </section>
            {n === AFTER && (
              <section id="discussion" className="chapter">
                <div className="stage">
                  <figure className="iceberg">
                    <ol>
                      {discussion.layers.map(([name, role]) => <li key={name}><strong>{name}</strong>{role}</li>)}
                    </ol>
                    {discussion.summary.map((t) => <p key={t}>{t}</p>)}
                    <figcaption>{discussion.caption}</figcaption>
                  </figure>
                </div>
                <article>
                  <h2>{discussion.title}</h2>
                  <p>{discussion.intro}</p>
                  {discussion.cases.map((c) => <SectionBody key={c.heading} {...c} />)}
                  <NextButton href={`#slide-${AFTER + 1}`}>{`Next: ${slides[AFTER].nav}`}</NextButton>
                </article>
              </section>
            )}
            </Fragment>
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
          <NextButton href="#gallery">Next: Gallery</NextButton>
        </section>

        <section id="gallery" className="wide">
          <h2>Gallery</h2>
          <Gallery items={gallery} />
          <NextButton href="#share">Next: Share your view</NextButton>
        </section>

        <section id="share" className="wide share">
          <h2>Share your view</h2>
          <p id="share-terms">Contributions are optional and anonymous. Please leave out names, places, dates, and any detail that identifies a person. Shared stories are read as cultural illustrations, not as diagnoses or proof.</p>
          <form action={SHARE_URL} method="post">
            <label htmlFor="story">Your story or opinion</label>
            <textarea id="story" name="story" rows={7} maxLength={4000} required aria-describedby="share-terms" />
            <input type="hidden" name="_subject" value="New story to review" />
            {/* honeypot: people never see it, spam bots fill it */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
            <button type="submit">Send anonymously</button>
          </form>
          <a className="next back" href="#slide-1">Back to beginning<span aria-hidden="true" /></a>
        </section>
      </main>
    </>
  );
}
