import Featured from "../components/Featured";
import Footer from "../components/Footer";
import Hero from "../components/Hero";

const Home = () => (
  <main>
    <Hero />
    <section id="featured" className="scroll-mt-20 bg-white"><Featured /></section>
    <section id="about" className="scroll-mt-20 bg-[#24352f] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-32">
        <div><p className="mb-4 text-xs font-bold uppercase tracking-[.22em] text-[#e9b872]">Our philosophy</p><h2 className="font-display text-4xl font-medium leading-tight sm:text-6xl">Less noise.<br/><span className="italic text-[#e9b872]">More good things.</span></h2></div>
        <div className="max-w-xl self-end">
          <p className="text-lg leading-8 text-white/75">We believe a good shop should feel less like a warehouse and more like advice from a friend. Every piece in our collection earns its place through thoughtful design and everyday usefulness.</p>
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-8"><div><strong className="font-display text-3xl">04</strong><p className="mt-1 text-xs text-white/55">Curated pieces</p></div><div><strong className="font-display text-3xl">30</strong><p className="mt-1 text-xs text-white/55">Days to return</p></div><div><strong className="font-display text-3xl">100%</strong><p className="mt-1 text-xs text-white/55">Considered</p></div></div>
        </div>
      </div>
    </section>
    <Footer />
  </main>
);

export default Home;
