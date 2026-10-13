import { Link } from "react-router-dom";
import shoe from "../assets/shoe.jpg";

const CartDrawer = () => (
  <main className="min-h-[calc(100vh-73px)] bg-[#f8f5ef] px-5 py-12 sm:px-8 lg:py-20">
    <div className="mx-auto max-w-5xl">
      <div className="mb-10 flex items-end justify-between"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#c96442]">Your selection</p><h1 className="font-display text-4xl font-medium text-stone-950 sm:text-5xl">Shopping bag <span className="text-stone-400">(1)</span></h1></div><Link to="/" className="hidden text-sm font-semibold text-stone-600 hover:text-stone-950 sm:block">Continue shopping →</Link></div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_.8fr]">
        <section className="rounded-[2rem] bg-white p-5 sm:p-7" aria-label="Cart items">
          <div className="flex gap-5"><img src={shoe} alt="Running Shoes" className="h-32 w-28 rounded-2xl object-cover sm:h-40 sm:w-36"/><div className="flex min-w-0 flex-1 flex-col"><div className="flex justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-stone-400">Shoes</p><h2 className="font-display mt-1 text-xl font-medium">Running Shoes</h2></div><p className="font-semibold">$99</p></div><div className="mt-auto flex items-center justify-between"><div className="flex items-center rounded-full border border-stone-200 p-1"><button className="grid h-8 w-8 place-items-center rounded-full hover:bg-stone-100" aria-label="Decrease quantity">−</button><span className="w-7 text-center text-sm">1</span><button className="grid h-8 w-8 place-items-center rounded-full hover:bg-stone-100" aria-label="Increase quantity">+</button></div><button className="text-xs text-stone-400 underline underline-offset-4 hover:text-[#c96442]">Remove</button></div></div></div>
        </section>
        <aside className="h-fit rounded-[2rem] bg-[#24352f] p-7 text-white"><h2 className="font-display text-2xl font-medium">Order summary</h2><div className="mt-7 space-y-4 text-sm text-white/65"><div className="flex justify-between"><span>Subtotal</span><span className="text-white">$99</span></div><div className="flex justify-between"><span>Shipping</span><span className="text-white">$8</span></div></div><div className="my-6 border-t border-white/15"/><div className="flex justify-between font-semibold"><span>Total</span><span className="font-display text-2xl">$107</span></div><button className="mt-7 w-full rounded-full bg-[#e9b872] py-3.5 text-sm font-bold text-stone-950 transition hover:bg-white">Secure checkout</button><p className="mt-4 text-center text-xs text-white/40">Taxes calculated at checkout</p></aside>
      </div>
    </div>
  </main>
);

export default CartDrawer;
