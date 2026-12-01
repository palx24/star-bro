'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../../../lib/supabase';

export default function ReadScript() {
  const { id } = useParams();
  const [user, setUser] = useState(undefined);
  const [script, setScript] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const { data: sessionData } = await supabase.auth.getSession();
      const u = sessionData.session?.user ?? null;
      setUser(u);
      if (!u) return;

      const { data, error } = await supabase.from('scripts').select('*').eq('id', id).single();
      if (error) setError(error.message);
      else setScript(data);
    }
    load();
  }, [id]);

  if (user === undefined) return <p className="meta">Loading…</p>;

  if (user === null) {
    return (
      <div className="card">
        <p>Please <Link href="/login">login</Link> to read this entry.</p>
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;
  if (!script) return <p className="meta">Loading…</p>;

  const mark = `${user.email} · Starbro`;
  const marks = Array.from({ length: 40 }, (_, i) => <span key={i}>{mark}</span>);

  return (
    <>
      <h1 style={{ marginBottom: 4 }}>{script.title}</h1>
      <div className="meta">
        {script.kind} · by {script.author_name} · posted {new Date(script.created_at).toLocaleString()}
      </div>

      <div
        className="card reader noselect"
        onContextMenu={(e) => e.preventDefault()}
        onCopy={(e) => e.preventDefault()}
        onCut={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <pre>{script.body}</pre>
        <div className="watermark">{marks}</div>
      </div>

      <p className="meta">
        This work belongs to its author. Copying or republishing it without permission is not allowed.
      </p>
    </>
  );
}