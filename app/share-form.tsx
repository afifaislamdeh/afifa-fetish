'use client';
import { startTransition, useActionState, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { shareStory } from './actions';

export default function ShareForm() {
  const [result, action, pending] = useActionState(shareStory, { ok: false, message: '' });
  const [named, setNamed] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const router = useRouter();

  // clear the box only once the story is saved, so a failed send keeps what was typed
  useEffect(() => {
    if (!result.ok) return;
    form.current?.reset();
    router.refresh(); // shows the new story in the list below
  }, [result, router]);

  return (
    <form
      ref={form}
      action={action}
      onReset={() => setNamed(false)}
      onSubmit={(e) => {
        e.preventDefault(); // a plain form action would empty the fields even on failure
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <fieldset>
        <legend>How do you want to send it?</legend>
        <label><input type="radio" name="mode" value="anonymous" defaultChecked onChange={() => setNamed(false)} /> Anonymous</label>
        <label><input type="radio" name="mode" value="named" onChange={() => setNamed(true)} /> With my details</label>
      </fieldset>
      {named && (
        <>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" maxLength={100} autoComplete="name" required />
          <label htmlFor="contact">Email or phone (optional)</label>
          <input id="contact" name="contact" type="text" maxLength={200} />
          <p>Your name appears publicly with your story. Your email or phone is never shown.</p>
        </>
      )}
      <label htmlFor="story">Your story or opinion</label>
      <textarea id="story" name="story" rows={7} maxLength={4000} required aria-describedby="share-terms" />
      {/* honeypot: people never see it, spam bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden />
      <button type="submit" disabled={pending}>{pending ? 'Sending…' : named ? 'Send with my details' : 'Send anonymously'}</button>
      <p role="status">{result.message}</p>
    </form>
  );
}
