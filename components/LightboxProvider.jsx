'use client';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Lightbox from './Lightbox';

const Ctx = createContext(null);
export const useLightbox = () => useContext(Ctx);

export default function LightboxProvider({ images, alt = '', children }) {
  const [index, setIndex] = useState(null);

  // بيرجّع true لو الصورة موجودة في القائمة وفتحها
  const open = useCallback((src) => {
    const i = images.indexOf(src);
    if (i < 0) return false;
    setIndex(i);
    return true;
  }, [images]);

  const value = useMemo(() => ({ open }), [open]);
  const close = useCallback(() => setIndex(null), []);

  return (
    <Ctx.Provider value={value}>
      {children}
      {index !== null && <Lightbox images={images} start={index} alt={alt} onClose={close} />}
    </Ctx.Provider>
  );
}