import type { Metadata } from 'next';
import { Calculator } from '@/components/Calculator';
import { PageHero } from '@/components/PageHero';
import { getContent } from '@/content/get-content';

export const revalidate = 60;
export const metadata: Metadata = {
  title: 'Packages & Prices',
  description: 'Logo design and social media packages with clear prices. Build your package and send it on WhatsApp.',
};

export default async function PackagesPage() {
  const { settings, packages, addons } = await getContent();

  return (
    <>
      <PageHero label="Packages / Price calculator" title={settings.packagesTitle} lead={settings.packagesIntro} />

      <Calculator packages={packages} addons={addons} whatsapp={settings.whatsapp} />
    </>
  );
}
