'use server';

import { ObjectId } from 'mongodb';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { stories } from '../db';
import { MAX_AGE, newToken, passwordOk, tokenOk } from './session';

export async function login(form: FormData) {
  if (!passwordOk(String(form.get('password') ?? ''))) {
    // shortcut: a fixed delay only slows guessing; add per-IP limits if the password is ever weak
    await new Promise((done) => setTimeout(done, 1000));
    redirect('/admin?wrong=1');
  }
  (await cookies()).set('admin', newToken(), {
    httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/admin', maxAge: MAX_AGE,
  });
  redirect('/admin');
}

// a server action is a public endpoint, so it checks the session itself
export async function respond(form: FormData) {
  if (!tokenOk((await cookies()).get('admin')?.value)) redirect('/admin');
  const id = String(form.get('id'));
  if (!ObjectId.isValid(id)) redirect('/admin');
  const reply = String(form.get('reply') ?? '').trim().slice(0, 4000);
  // `public: true` keeps stories sent under the old private promise off the website
  await (await stories()).updateOne(
    { _id: new ObjectId(id), public: true },
    { $set: { reply, published: form.get('published') === 'yes' } },
  );
  revalidatePath('/admin');
}

export async function logout() {
  (await cookies()).delete({ name: 'admin', path: '/admin' });
  redirect('/admin');
}
