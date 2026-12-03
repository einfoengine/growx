import Script from "next/script";

/** Sets <html data-theme> before paint: the visitor's saved choice, else their
 *  system preference, else light. Pairs with <ThemeToggle> (key `growx-theme`). */
export default function ThemeScript() {
  const js = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('growx-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}d.dataset.theme=t;}catch(e){d.dataset.theme='light';}})();`;
  return (
    <Script id="growx-theme-bootstrap" strategy="beforeInteractive">
      {js}
    </Script>
  );
}
