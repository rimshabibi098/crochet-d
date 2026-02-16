"use client";
import React, { useState, useEffect } from 'react';

// --- Types ---
type Product = { id: number; name: string; price: string; image: string };

export default function RimshaCrochetStore() {
  const [activePage, setActivePage] = useState('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [pass, setPass] = useState("");
  const [newProd, setNewProd] = useState({ name: '', price: '', image: '' });

  // Initial dummy data for visual appeal
  useEffect(() => {
    const savedProducts = localStorage.getItem('crochet_prods');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const initialItems = [
        { id: 1, name: "Premium Granny Square Bag", price: "2500", image: "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=500" },
        { id: 2, name: "Handmade Winter Muffler", price: "1800", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=500" },
        { id: 3, name: "Crochet Table Mat Set", price: "1200", image: "/table.jpg" }
      ];
      setProducts(initialItems);
      localStorage.setItem('crochet_prods', JSON.stringify(initialItems));
    }
    const savedCart = localStorage.getItem('crochet_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const updateProducts = (newItems: Product[]) => {
    setProducts(newItems);
    localStorage.setItem('crochet_prods', JSON.stringify(newItems));
  };

  const addToCart = (p: Product) => {
    const newCart = [...cart, p];
    setCart(newCart);
    localStorage.setItem('crochet_cart', JSON.stringify(newCart));
    alert("✨ Awesome! Item added to your cart.");
  };

  const Navbar = () => (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md p-4 flex flex-wrap justify-center gap-3 border-b border-gray-800 shadow-xl">
      <button onClick={() => setActivePage('home')} className="bg-pink-600 text-white px-5 py-2 rounded-full hover:scale-110 transition shadow-[0_0_15px_rgba(219,39,119,0.5)] font-bold">Home</button>
      <button onClick={() => setActivePage('about')} className="bg-purple-600 text-white px-5 py-2 rounded-full hover:scale-110 transition font-bold">About</button>
      <button onClick={() => setActivePage('location')} className="bg-cyan-500 text-white px-5 py-2 rounded-full hover:scale-110 transition font-bold">Location</button>
      <button onClick={() => setActivePage('contact')} className="bg-yellow-500 text-black px-5 py-2 rounded-full hover:scale-110 transition font-bold">Contact</button>
      <button onClick={() => setActivePage('cart')} className="bg-blue-600 text-white px-5 py-2 rounded-full hover:scale-110 transition font-bold">Cart ({cart.length})</button>
      <button onClick={() => setActivePage('admin')} className="bg-red-600 text-white px-5 py-2 rounded-full hover:scale-110 transition font-bold">Admin</button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-pink-500">
      <style jsx global>{`
        @keyframes rgb {
          0% { border-color: #ff0000; box-shadow: 0 0 20px #ff0000; }
          33% { border-color: #00ff00; box-shadow: 0 0 20px #00ff00; }
          66% { border-color: #0000ff; box-shadow: 0 0 20px #0000ff; }
          100% { border-color: #ff0000; box-shadow: 0 0 20px #ff0000; }
        }
        .rgb-anim { border: 4px solid; animation: rgb 4s linear infinite; }
      `}</style>

      <Navbar />

      <main className="max-w-6xl mx-auto p-6">
        
        {/* --- HOME PAGE --- */}
        {activePage === 'home' && (
          <div className="py-10 animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 bg-gray-900/50 p-8 rounded-[3rem] border border-gray-800">
                <div className="text-left md:w-2/3">
                    <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mb-4 leading-tight">
                        Rimsha's <br/> Crochet Studio
                    </h1>
                    <p className="text-2xl text-gray-400 font-light">Elegance in every stitch. Discover premium handmade crochet art.</p>
                </div>
                <div className="w-56 h-56 rounded-full overflow-hidden rgb-anim shadow-2xl relative">
                    <img src="/rumsha.jpeg" alt="Rimsha Bibi" className="w-full h-full object-cover" />
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
              {products.map(p => (
                <div key={p.id} className="bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-pink-500 transition-all duration-300 group">
                  <div className="h-72 bg-gray-800 overflow-hidden relative">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-pink-400 uppercase tracking-widest">Handmade</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-100">{p.name}</h3>
                    <p className="text-pink-400 font-mono text-xl mt-1">Rs. {p.price}</p>
                    <button onClick={() => addToCart(p)} className="w-full mt-4 bg-white text-black hover:bg-pink-600 hover:text-white py-3 rounded-xl font-black transition-all">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- ABOUT PAGE --- */}
        {activePage === 'about' && (
          <div className="py-16 max-w-5xl mx-auto space-y-12">
             <div className="bg-gray-900 p-10 rounded-[3rem] border border-purple-500/20 flex flex-col md:flex-row gap-12 items-center">
                <img src="/room.jpg" className="w-80 h-96 rounded-3xl object-cover shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
                <div>
                    <h2 className="text-4xl font-black text-purple-400 mb-6 uppercase tracking-tighter italic">Crafting Dreams with a Hook</h2>
                    <p className="text-gray-300 leading-relaxed text-lg mb-6">
                        Welcome to my creative space! I'm Rimsha Bibi, and crochet is my language. From cozy mufflers to trendy bags, every loop is made with perfection. I believe that handmade items carry a soul that factory-made things never can.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/40 p-5 rounded-2xl border border-gray-800">
                            <h4 className="text-pink-500 font-bold">100% Organic</h4>
                            <p className="text-sm text-gray-500">Premium quality wool & yarn used.</p>
                        </div>
                        <div className="bg-black/40 p-5 rounded-2xl border border-gray-800">
                            <h4 className="text-cyan-400 font-bold">Custom Orders</h4>
                            <p className="text-sm text-gray-500">Designs tailored to your taste.</p>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        )}

        {/* --- LOCATION PAGE --- */}
        {activePage === 'location' && (
          <div className="py-16 text-center">
            <h2 className="text-5xl font-black mb-8 text-cyan-400">Where We Are</h2>
            <div className="max-w-4xl mx-auto bg-gray-900 rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl">
                <div className="h-96 bg-gray-800 relative flex items-center justify-center">
                   {/* This is a placeholder for a Map UI */}
                   <div className="absolute inset-0 opacity-40 bg-[url('https://www.google.com/maps/d/thumbnail?mid=1_f7E_GkL0rS-X2l5q6j4zVp2T0E')] bg-cover"></div>
                   <div className="relative z-10 bg-black/80 p-8 rounded-2xl border border-cyan-500/50 backdrop-blur-md">
                      <h3 className="text-2xl font-bold mb-2">Based in Pakistan</h3>
                      <p className="text-gray-400 italic">Available Online - Shipping Worldwide</p>
                      <div className="mt-4 flex flex-col gap-2 text-sm">
                        <span className="flex items-center gap-2">📍 Lahore, Punjab, Pakistan</span>
                        <span className="flex items-center gap-2">🚚 Delivery: 3-5 Working Days (Domestic)</span>
                      </div>
                   </div>
                </div>
            </div>
          </div>
        )}

        {/* --- CONTACT PAGE --- */}
        {activePage === 'contact' && (
          <div className="py-20 text-center max-w-2xl mx-auto">
            <h2 className="text-6xl font-black mb-8 text-yellow-500 tracking-tighter">Let's Connect</h2>
            <p className="text-xl text-gray-400 mb-12">I'd love to hear from you! Whether it's a question or a custom order request.</p>
            
            <a href="https://wa.me/923000000000" target="_blank" rel="noreferrer" 
               className="group relative inline-flex items-center gap-4 bg-[#25D366] text-black font-black text-2xl px-12 py-6 rounded-full transition-all hover:scale-105 shadow-[0_20px_50px_rgba(37,211,102,0.3)]">
               <span className="absolute -inset-1 rounded-full bg-green-400 blur opacity-20 group-hover:opacity-100 transition duration-1000"></span>
               <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-10 h-10 relative" alt="whatsapp" />
               <span className="relative">WhatsApp Rimsha</span>
            </a>
            
            <div className="mt-20 flex justify-center gap-10 grayscale opacity-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" className="w-8 h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" className="w-8 h-8" />
            </div>
          </div>
        )}

        {/* --- CART PAGE --- */}
        {activePage === 'cart' && (
          <div className="py-10 max-w-3xl mx-auto">
            <h2 className="text-4xl font-black mb-8 text-blue-400 italic">Shopping Bag</h2>
            {cart.length === 0 ? (
                <div className="text-center py-24 bg-gray-900 rounded-[3rem] border border-dashed border-gray-800">
                    <p className="text-gray-500 text-2xl">Your bag is as light as air. Fill it!</p>
                    <button onClick={() => setActivePage('home')} className="mt-6 text-pink-500 underline font-bold underline-offset-8">Browse Designs</button>
                </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, idx) => (
                  <div key={idx} className="bg-gray-900 p-5 rounded-3xl flex items-center gap-6 border border-gray-800 shadow-xl group">
                    <img src={item.image} className="w-28 h-28 rounded-2xl object-cover shadow-lg group-hover:rotate-3 transition-transform" alt={item.name} />
                    <div className="flex-1">
                      <h4 className="font-black text-xl text-gray-200">{item.name}</h4>
                      <p className="text-blue-400 text-lg font-mono font-bold italic">Rs. {item.price}</p>
                    </div>
                    <button onClick={() => { 
                        const n = [...cart]; n.splice(idx, 1); setCart(n); 
                        localStorage.setItem('crochet_cart', JSON.stringify(n)); 
                    }} className="bg-red-500/10 text-red-500 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition">×</button>
                  </div>
                ))}
                <div className="pt-10 border-t border-gray-800 flex flex-col items-end gap-4">
                  <span className="text-4xl font-black tracking-tighter">Total: <span className="text-blue-500 font-mono">Rs. {cart.reduce((a, b) => a + Number(b.price), 0)}</span></span>
                  <button className="bg-blue-600 px-16 py-5 rounded-2xl font-black text-2xl hover:bg-blue-500 transition shadow-2xl shadow-blue-500/30">Checkout Order</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- ADMIN PAGE --- */}
        {activePage === 'admin' && (
          <div className="max-w-xl mx-auto py-10">
            {!isAdmin ? (
              <div className="bg-gray-900 p-12 rounded-[3rem] border border-red-500/30 shadow-[0_20px_100px_rgba(239,68,68,0.1)]">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">🔒</div>
                <h2 className="text-3xl font-black mb-8 text-center text-red-500 uppercase tracking-widest">Admin Restricted</h2>
                <input type="password" placeholder="Key Password" value={pass} onChange={(e)=>setPass(e.target.value)} className="w-full p-4 bg-black border border-gray-800 rounded-2xl mb-6 outline-none focus:border-red-500 transition font-mono text-center text-xl" />
                <button onClick={() => pass === "rimsha123" ? setIsAdmin(true) : alert("⛔ Access Denied!")} className="w-full bg-red-600 py-4 rounded-2xl font-black text-xl hover:bg-red-500 transition">Unlock Dashboard</button>
              </div>
            ) : (
              <div className="space-y-8 animate-in zoom-in duration-300">
                <div className="bg-gray-900 p-8 rounded-[2rem] border border-green-500/20">
                  <h3 className="text-2xl font-black mb-6 text-green-400 italic underline underline-offset-8">Post New Crochet Design</h3>
                  <div className="space-y-4">
                    <input placeholder="Product Name" className="w-full p-4 bg-black rounded-xl border border-gray-800" value={newProd.name} onChange={e=>setNewProd({...newProd, name: e.target.value})} />
                    <input placeholder="Price (PKR)" className="w-full p-4 bg-black rounded-xl border border-gray-800" value={newProd.price} onChange={e=>setNewProd({...newProd, price: e.target.value})} />
                    <input placeholder="Paste Image URL" className="w-full p-4 bg-black rounded-xl border border-gray-800" value={newProd.image} onChange={e=>setNewProd({...newProd, image: e.target.value})} />
                    {newProd.image && <div className="p-2 border border-dashed border-gray-700 rounded-xl"><img src={newProd.image} className="h-40 w-full object-cover rounded-lg" alt="preview" /></div>}
                    <button onClick={() => { 
                        if(!newProd.name || !newProd.image) return alert("Please fill all details!");
                        updateProducts([{...newProd, id: Date.now()}, ...products]); 
                        setNewProd({name:'', price:'', image:''});
                    }} className="w-full bg-green-600 py-4 rounded-2xl font-black text-xl hover:bg-green-500">Publish to Store</button>
                  </div>
                </div>
                
                <div className="bg-gray-900 p-8 rounded-[2rem] border border-gray-800">
                    <h3 className="text-xl font-bold mb-6 text-gray-500 uppercase tracking-widest">Current Inventory</h3>
                    <div className="max-h-80 overflow-y-auto space-y-3 pr-2">
                        {products.map(p => (
                            <div key={p.id} className="flex justify-between items-center p-4 bg-black/40 rounded-xl border border-gray-800">
                                <div className="flex items-center gap-4">
                                    <img src={p.image} className="w-12 h-12 rounded-lg object-cover" />
                                    <span className="font-bold">{p.name}</span>
                                </div>
                                <button onClick={() => updateProducts(products.filter(x => x.id !== p.id))} className="text-red-500 font-bold hover:scale-110 transition">Delete</button>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => setIsAdmin(false)} className="mt-8 text-gray-600 w-full text-center text-sm font-bold uppercase hover:text-red-400 transition">Logout Admin</button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      
      <footer className="py-12 border-t border-gray-900 text-center text-gray-600 text-sm">
         <p>© 2026 Rimsha's Crochet Studio. All Rights Reserved.</p>
         <p className="mt-2 text-pink-500/50 italic">Handmade with Heart in Pakistan</p>
      </footer>
    </div>
  );
}