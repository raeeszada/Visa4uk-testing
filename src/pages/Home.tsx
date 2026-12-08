import Hero from '../components/Hero';
import CountrySection from '../components/CountrySection';
import HowItWorks from '../components/HowItWorks';
import FAQ from '../components/FAQ';
import { regions } from '../data/countries';

export default function Home() {
  return (
    <>
      <Hero />
      {regions.map(r => <CountrySection key={r.id} {...r} />)}
      <HowItWorks />
      <FAQ />
    </>
  );
}
