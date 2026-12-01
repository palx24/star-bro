'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabase';

export default function Nav() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = '/';
  }

  return (
    <nav>
      <Link href="/" className="brand">★ Starbro</Link>
      <div className="links">
        <Link href="/upload">Upload</Link>
        {user ? (
          <button className="secondary" onClick={logout}>Logout</button>
        ) : (
          <Link href="/login" className="btn">Login</Link>
        )}
      </div>
    </nav>
  );
}