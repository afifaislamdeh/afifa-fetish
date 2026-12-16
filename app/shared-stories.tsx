import { connection } from 'next/server';
import { stories, type Story } from './db';

export default async function SharedStories() {
  await connection(); // read on each visit, never at build time
  let list: Story[] = [];
  try {
    // contact is left out on purpose: it must never reach the public page
    // shortcut: newest 100 only; add paging when there are more
    list = await (await stories())
      .find({ published: true }, { projection: { _id: 0, story: 1, name: 1, reply: 1 } })
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
  } catch (error) {
    console.error('reading published stories failed:', error);
  }
  if (!list.length) return null;
  return (
    <div className="voices">
      <h3>Voices shared here</h3>
      {list.map((s, i) => (
        <article key={i} className="card">
          <strong>{s.name || 'Anonymous'}</strong>
          <p>{s.story}</p>
          {s.reply && <blockquote><strong>Researcher’s reply</strong><p>{s.reply}</p></blockquote>}
        </article>
      ))}
    </div>
  );
}
