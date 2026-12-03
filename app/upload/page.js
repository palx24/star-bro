'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function Upload() {
  const [user, setUser] = useState(undefined);
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState('script');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);

    const authorName = user.user_metadata?.name || user.email.split('@')[0];
    const { data, error } = await supabase
      .from('scripts')
      .insert({ user_id: user.id, author_name: authorName, title, kind, body })
      .select('id')
      .single();

    setBusy(false);
    if (error) setError(error.message);
    else window.location.href = `/script/${data.id}`;
  }

  if (user === undefined) return <p className="meta">Loading…</p>;

  if (user === null) {
    return (
      <div className="card">
        <p>Please <Link href="/login">login</Link> to upload your work.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Upload your work</h2>
      <p className="meta">
        Your entry is timestamped when you post it. You keep full ownership. Entries cannot be edited after posting.
      </p>
      <form onSubmit={submit}>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} />

        <label>Type</label>
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="script">Full movie script</option>
          <option value="dialogue">Dialogue</option>
          <option value="scene">Scene</option>
        </select>

        <label>Your text</label>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} required minLength={50} />

        {error && <div className="error">{error}</div>}
        <button disabled={busy}>{busy ? 'Posting…' : 'Post to Starbro'}</button>
      </form>
    </div>
  );
}