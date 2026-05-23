import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Equation from './components/Equation';
import Flavors from './components/Flavors';
import Manifesto from './components/Manifesto';
import Disclaimer from './components/Disclaimer';
import Ingredients from './components/Ingredients';
import WaitList from './components/WaitList';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Equation />
        <Flavors />
        <Manifesto />
        <Disclaimer />
        <Ingredients />
        <WaitList />
      </main>
      <Footer />
    </>
  );
}
