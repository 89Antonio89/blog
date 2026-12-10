import { useState } from "react";
import { CareerHighlights } from "./components/CareerHighlights";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InterviewQA } from "./components/InterviewQA";
import { Lightbox, LightboxItem } from "./components/Lightbox";
import { PhotoStrip } from "./components/PhotoStrip";

export function App() {
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number | null;
  }>({ items: [], index: null });

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxState({ items, index });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  };

  const changeLightboxIndex = (nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <CareerHighlights />
        <Experience />
        <PhotoStrip onSelect={openLightbox} />
        <InterviewQA />
      </main>
      <Footer />
      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={closeLightbox}
        onChange={changeLightboxIndex}
      />
    </>
  );
}

export default App;
