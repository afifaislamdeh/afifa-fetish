'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { MAX_AGE, newToken, passwordOk } from './session';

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

export async function logout() {
  (await cookies()).delete({ name: 'admin', path: '/admin' });
  redirect('/admin');
}
