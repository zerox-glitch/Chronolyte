import { useEffect, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import '../styles/install-app.css';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** Browser install is always initiated by a visitor, never automatically. */
export function InstallApp() {
  const { pathname } = useLocation();
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const panelHeading = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) return;
    panelHeading.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); previousFocus.current?.focus(); } };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);
  useEffect(() => {
    setInstalled(isStandalone());
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    try { setDismissed(sessionStorage.getItem('chronolyte.install.dismissed') === '1'); } catch { /* optional storage */ }
    const timer = window.setTimeout(() => setReady(true), 12000);
    const beforeInstall = (event: Event) => { event.preventDefault(); setPrompt(event as InstallPromptEvent); };
    const appInstalled = () => { setInstalled(true); setPrompt(null); setOpen(false); };
    const openInstall = () => { previousFocus.current = document.activeElement as HTMLElement; setOpen(true); setDismissed(false); };
    window.addEventListener('beforeinstallprompt', beforeInstall);
    window.addEventListener('appinstalled', appInstalled);
    window.addEventListener('chronolyte:install', openInstall);
    return () => { clearTimeout(timer); window.removeEventListener('beforeinstallprompt', beforeInstall); window.removeEventListener('appinstalled', appInstalled); window.removeEventListener('chronolyte:install', openInstall); };
  }, []);
  const dismiss = () => { if (open) previousFocus.current?.focus(); setOpen(false); setDismissed(true); try { sessionStorage.setItem('chronolyte.install.dismissed', '1'); } catch { /* optional storage */ } };
  const install = async () => {
    if (!prompt) return;
    try { await prompt.prompt(); await prompt.userChoice; } catch { /* Browser may no longer offer this prompt. */ }
    setPrompt(null);
    setOpen(false);
    setDismissed(true);
  };
  if (installed || pathname.startsWith('/admin')) return null;
  if (!open && (!ready || dismissed || (!prompt && !ios))) return null;
  return <aside className="install-app" aria-label="Install Chronolyte">
    <button type="button" className="install-app__close" aria-label="Dismiss install option" onClick={dismiss}><X size={16}/></button>
    <div className="install-app__content">
      <strong ref={panelHeading} tabIndex={-1}>Keep Chronolyte close</strong>
      <p>Add Chronolyte to your device for quick access anytime. An internet connection is needed.</p>
      {prompt ? <button type="button" className="install-app__action" onClick={install}><Download size={16}/> Install Chronolyte</button> : !open ? <button type="button" className="install-app__action" onClick={event => { previousFocus.current = event.currentTarget; setOpen(true); }}><Download size={16}/> Install Chronolyte</button> : ios ? <p className="install-app__help">In your browser, tap Share, then choose <b>Add to Home Screen</b>. You may need to scroll the menu.</p> : <p className="install-app__help">Open your browser’s menu and look for <b>Install app</b> or <b>Add to home screen</b>, if supported.</p>}
    </div>
  </aside>;
}

/** A persistent way to find the instructions after dismissing the suggestion. */
export function InstallAppLink() {
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    setInstalled(isStandalone());
    const onInstalled = () => setInstalled(true);
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);
  if (installed) return null;
  return <button type="button" className="install-app__footer-link" onClick={() => window.dispatchEvent(new Event('chronolyte:install'))}><Download size={14}/> Install Chronolyte</button>;
}
