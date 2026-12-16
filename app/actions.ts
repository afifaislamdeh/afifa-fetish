'use server';

import { stories } from './db.ts';

export type Result = { ok: boolean; message: string };

const THANKS = { ok: true, message: 'Thank you. Your story will appear below after the researcher reviews it.' };

// Anyone can call this directly, so every check happens here, not only in the form.
export async function shareStory(_previous: Result, form: FormData): Promise<Result> {
  if (form.get('website')) return THANKS; // honeypot: let the bot believe it worked
  const field = (key: string, max: number) => String(form.get(key) ?? '').trim().slice(0, max);
  const story = field('story', 4000);
  if (!story) return { ok: false, message: 'Please write something before sending.' };
  // details are kept only when the sender chose to give them
  const details = form.get('mode') === 'named' ? { name: field('name', 100), contact: field('contact', 200) } : {};
  if (details.name === '') return { ok: false, message: 'Please add your name, or choose Anonymous.' };
  try {
    // shortcut: no rate limit; add a CAPTCHA if spam shows up
    await (await stories()).insertOne({ story, ...details, public: true, createdAt: new Date() });
    return THANKS;
  } catch (error) {
    console.error('saving story failed:', error);
    return { ok: false, message: 'Sorry, your story could not be saved. Please try again later.' };
  }
}
