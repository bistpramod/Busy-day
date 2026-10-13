const Footer = () => (
  <footer id="contact" className="scroll-mt-20 bg-[#171715] text-white">
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-[1.5fr_1fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#e9b872]">Stay in the loop</p><h2 className="font-display mt-4 max-w-xl text-4xl font-medium sm:text-5xl">Good finds, occasionally in your inbox.</h2></div>
        <form className="self-end" onSubmit={(event) => event.preventDefault()}><label htmlFor="email" className="sr-only">Email address</label><div className="flex border-b border-white/40"><input id="email" type="email" placeholder="Email address" className="min-w-0 flex-1 bg-transparent py-4 outline-none placeholder:text-white/40"/><button className="px-3 font-semibold text-[#e9b872]" type="submit">Join →</button></div></form>
      </div>
      <div className="flex flex-col gap-8 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="font-display text-2xl font-semibold">Multiple Bits</p><p className="mt-2 text-sm text-white/45">Thoughtful goods for everyday living.</p></div>
        <div className="flex flex-wrap gap-6 text-sm text-white/60"><a href="#featured" className="hover:text-white">Collection</a><a href="#about" className="hover:text-white">Our story</a><a href="mailto:hello@multiplebits.co" className="hover:text-white">hello@multiplebits.co</a></div>
      </div>
      <p className="mt-10 text-xs text-white/30">© 2026 Multiple Bits. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
