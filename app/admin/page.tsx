import type { Metadata } from 'next';
import type { WithId } from 'mongodb';
import { cookies } from 'next/headers';
import { stories, type Story } from '../db';
import { login, logout, respond } from './actions';
import { tokenOk } from './session';

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

const FILTERS = [['all', 'All'], ['named', 'With details'], ['anonymous', 'Anonymous']] as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ wrong?: string; show?: string }> }) {
  const { wrong, show } = await searchParams;
  if (!tokenOk((await cookies()).get('admin')?.value)) {
    return (
      <main className="admin login">
        <form action={login} className="card">
          <h1>Researcher sign in</h1>
          <p>Review and reply to shared stories.</p>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          {wrong && <p role="alert">Wrong password. Try again.</p>}
          <button type="submit">Log in</button>
          <a href="/">Back to the website</a>
        </form>
      </main>
    );
  }

  let list: WithId<Story>[] | undefined;
  try {
    // shortcut: newest 200 only; add paging when there are more
    list = await (await stories()).find().sort({ createdAt: -1 }).limit(200).toArray();
  } catch (error) {
    console.error('reading stories failed:', error);
  }

  const count = { all: list?.length ?? 0, named: list?.filter((s) => s.name).length ?? 0, anonymous: list?.filter((s) => !s.name).length ?? 0 };
  const filter = FILTERS.find(([key]) => key === show)?.[0] ?? 'all';
  const visible = list?.filter((s) => filter === 'all' || (filter === 'named') === !!s.name);

  return (
    <main className="admin">
      <header>
        <h1>Shared stories</h1>
        <a href="/">View website</a>
        <form action={logout}><button type="submit">Log out</button></form>
      </header>

      {!list && <p role="alert" className="card">Could not reach the database. Reload to try again.</p>}
      {list && (
        <nav className="filters" aria-label="Filter stories">
          {FILTERS.map(([key, label]) => (
            <a key={key} href={`/admin?show=${key}`} aria-current={key === filter ? 'page' : undefined}>
              <strong>{count[key]}</strong>{label}
            </a>
          ))}
        </nav>
      )}
      {visible?.length === 0 && <p className="card">No stories here yet.</p>}
      {visible?.map((s) => (
        <article key={s._id.toString()} className="card">
          <div>
            <strong>{s.name || 'Anonymous'}</strong>
            {s.contact && <span>{s.contact}</span>}
            <time dateTime={s.createdAt.toISOString()}>
              {s.createdAt.toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', dateStyle: 'medium', timeStyle: 'short' })}
            </time>
          </div>
          <p>{s.story}</p>
          {s.public ? (
            <form action={respond}>
              <input type="hidden" name="id" value={s._id.toString()} />
              <label htmlFor={`reply-${s._id}`}>Your reply (shown publicly with the story)</label>
              <textarea id={`reply-${s._id}`} name="reply" rows={3} maxLength={4000} defaultValue={s.reply} />
              <span>{s.published ? 'On the website' : 'Hidden from the website'}</span>
              <button type="submit" name="published" value="yes">{s.published ? 'Save reply' : 'Publish'}</button>
              {s.published && <button type="submit" name="published" value="no">Hide</button>}
            </form>
          ) : (
            <p className="note">Sent when stories were private, so it cannot be published.</p>
          )}
        </article>
      ))}
    </main>
  );
}
