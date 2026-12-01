'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabase';

function Card({ item }) {
  return (
    <div className="card">
      <h3>
        <Link href={`/script/${item.id}`}>{item.title}</Link>
      </h3>
      <div className="meta">
        {item.kind} · by {item.author_name} · {new Date(item.created_at).toLocaleDateString()}
      </div>
      <div className="preview">
        {item.preview}
        {item.preview.length >= 300 ? '…' : ''}
      </div>
      <p>
        <Link href={`/script/${item.id}`}>Read more (login required) →</Link>
      </p>
    </div>
  );
}

export default function Home() {
  const [winner, setWinner] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const win = await supabase
        .from('script_previews')
        .select('*')
        .eq('is_winner', true)
        .order('created_at', { ascending: false })
        .limit(1);

      const all = await supabase
        .from('script_previews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (win.error || all.error) setError((win.error || all.error).message);
      setWinner(win.data?.[0] ?? null);
      setItems(all.data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <>
      {winner && (
        <div className="banner">
          <div className="label">★ WINNER OF THE MONTH</div>
          <h2 style={{ margin: '6px 0' }}>
            <Link href={`/script/${winner.id}`}>{winner.title}</Link>
          </h2>
          <div className="meta">by {winner.author_name}</div>
          <div className="preview">{winner.preview}…</div>
        </div>
      )}

      <h2>Latest entries</h2>
      {loading && <p className="meta">Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && items.length === 0 && (
        <p className="meta">No entries yet. Be the first to upload!</p>
      )}
      {items.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </>
  );
}