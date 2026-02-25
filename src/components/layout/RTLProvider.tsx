import React, { useEffect } from 'react';
export function RTLProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.dir = 'rtl';
    document.documentElement.lang = 'fa';
    document.body.classList.add('font-vazir');
  }, []);
  return <div dir="rtl" className="min-h-screen font-vazir">{children}</div>;
}