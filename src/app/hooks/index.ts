// ─────────────────────────────────────────────────────────────────────────────
//  src/app/hooks/useAccordion.ts
//  Reusable accordion/toggle logic. Used by CityPage, FAQPage, ServiceDetailPage.
//  Replaces duplicated `const [openItem, setOpenItem] = useState<T | null>(null)`
//  + `const toggle = (key) => setOpenItem(...)` pattern in 3 different files.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react';

export function useAccordion<T = string>() {
  const [openItem, setOpenItem] = useState<T | null>(null);
  const toggle = (key: T) => setOpenItem((prev) => (prev === key ? null : key));
  const isOpen = (key: T) => openItem === key;
  return { openItem, toggle, isOpen };
}

// ─────────────────────────────────────────────────────────────────────────────
//  src/app/hooks/useEmailForm.ts
//  Reusable EmailJS form submission. Used by Contact.tsx and CityContact.tsx.
//  Eliminates the duplicated form ref + loading/success/error state pattern.
// ─────────────────────────────────────────────────────────────────────────────

import { useRef } from 'react';
import emailjs from '@emailjs/browser';

export function useEmailForm() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading]         = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError]     = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      ) 
      .then(() => {
        setLoading(false);
        setShowSuccess(true);
        form.current?.reset();
        setTimeout(() => setShowSuccess(false), 4000);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        setShowError(true);
        setTimeout(() => setShowError(false), 4000);
      });
  };

  return { form, loading, showSuccess, showError, sendEmail };
}

// ─────────────────────────────────────────────────────────────────────────────
//  src/app/hooks/useIsMobile.ts
//  Detects mobile viewport. (Moved from ui/use-mobile.ts to hooks/ for clarity.)
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    mql.addEventListener('change', onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}
