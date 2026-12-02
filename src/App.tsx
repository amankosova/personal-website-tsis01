import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Education from '@/components/Education';
import Subjects from '@/components/Subjects';
import Hobbies from '@/components/Hobbies';
import Plans from '@/components/Plans';
import Footer from '@/components/Footer';
import { LangProvider } from '@/i18n';

function Page() {
  return (
    <div className="min-h-screen overflow-x-clip bg-cream-100">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Subjects />
        <Hobbies />
        <Plans />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
