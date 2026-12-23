'use client';
import { useEffect } from 'react';

// بيمنع القايمة اللي بتظهر بالضغط اليمين (Save image / Save video as) وسحب الصور
export default function NoSave() {
  useEffect(() => {
    const block = (e) => {
      if (e.target instanceof Element && e.target.closest('img, video')) e.preventDefault();
    };
    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);
    return () => {
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('dragstart', block);
    };
  }, []);
  return null;
}