'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Split interactive code while keeping both sections in the server HTML.
const Achievements = dynamic(
  () => import('../../sections/Achievements/Achievements')
);
const Certificates = dynamic(
  () => import('../../sections/Certificates/Certificates')
);

export default function LazySections() {
  return (
    <>
      <Suspense fallback={<div style={{ height: '100vh', background: 'var(--color-background-secondary)' }} />}>
        <Achievements />
      </Suspense>

      <Suspense fallback={<div style={{ height: '50vh', background: 'var(--color-background-secondary)' }} />}>
        <Certificates />
      </Suspense>
    </>
  );
}
