import { Hero } from '../components/home/Hero';
import { Bestsellers } from '../components/home/Bestsellers';
import { Categories } from '../components/home/Categories';
import { CompareRanges } from '../components/home/CompareRanges';

export default function Home() {
  return (
    <>
      <Hero />
      <Bestsellers />
      <Categories />
      <CompareRanges />
    </>
  );
}
