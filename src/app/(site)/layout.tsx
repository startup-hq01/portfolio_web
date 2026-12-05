import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Loader } from '@/components/Loader';
import { getContent } from '@/content/get-content';
import '../globals.css';

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { settings } = await getContent();
  return (
    <>
      {/* Before first paint: hold entrance animations until the loader leaves (4s safety net). */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "var d=document.documentElement;d.setAttribute('data-loading','');setTimeout(function(){d.removeAttribute('data-loading')},4000);",
        }}
      />
      <Loader />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
