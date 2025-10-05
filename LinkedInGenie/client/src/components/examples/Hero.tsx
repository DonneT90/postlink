import Hero from '../Hero';

export default function HeroExample() {
  return <Hero onOpenExample={() => console.log('Example modal opened')} />;
}
