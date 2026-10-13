import headphones from "../assets/headphones.jpg";
import shoe from "../assets/shoe.jpg";

const Hero = () => (
  <section className="overflow-hidden bg-[#f8f5ef]">
    <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-20">
      <div className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-stone-600"><span className="h-2 w-2 rounded-full bg-[#c96442]" /> Everyday, elevated</div>
        <h1 className="font-display max-w-3xl text-[clamp(3.4rem,8vw,7.5rem)] font-medium leading-[.84] tracking-[-.055em] text-stone-950">Find your<br/><span className="italic text-[#c96442]">better</span> basics.</h1>
        <p className="mt-8 max-w-lg text-base leading-7 text-stone-600 sm:text-lg">Thoughtful essentials with lasting design. A small collection, carefully chosen for the way you actually live.</p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#featured" className="rounded-full bg-stone-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#c96442]">Explore the collection</a>
          <a href="#about" className="group flex items-center gap-2 px-2 py-3 text-sm font-semibold text-stone-700">Why Multiple Bits <span className="transition group-hover:translate-x-1">→</span></a>
        </div>
        <div className="mt-12 flex items-center gap-8 border-t border-stone-300 pt-6 text-sm text-stone-600">
          <span><strong className="block text-lg text-stone-950">Free</strong> shipping over $100</span><span><strong className="block text-lg text-stone-950">30-day</strong> easy returns</span>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#dfb46f]/30 blur-3xl" />
        <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2.5rem] bg-stone-200 shadow-[0_30px_80px_rgba(41,37,36,.16)]">
          <img src={headphones} alt="Cream wireless headphones from the collection" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
          <span className="absolute right-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-stone-800 backdrop-blur">New arrival</span>
        </div>
        <div className="absolute -bottom-8 left-0 w-40 overflow-hidden rounded-3xl border-4 border-[#f8f5ef] bg-white shadow-xl sm:w-48">
          <img src={shoe} alt="Running shoe from the collection" className="aspect-square w-full object-cover" /><div className="p-3"><p className="text-xs text-stone-500">Bestseller</p><p className="font-semibold text-stone-900">Motion Runner</p></div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
