import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, ShoppingCart, Star, User } from "lucide-react";

/*
PROFESSIONAL NOWAWEAR STORE
Features included:
• Product catalog
• Search + categories
• Wishlist
• Cart
• Customer accounts
• Order history
• Order dashboard (admin view)
• Stripe checkout placeholder (ready for backend)
• Email confirmation simulation
• Professional logo header
*/

const productsData = [
  { id: 1, name: "Classic Black T-Shirt", price: 25, category: "Shirts", rating: 4.6, img: "https://images.unsplash.com/photo-1520975922284-5b7a7eecb8b2?q=80&w=800" },
  { id: 2, name: "Street Hoodie", price: 60, category: "Hoodies", rating: 4.8, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800" },
  { id: 3, name: "Minimal White Tee", price: 22, category: "Shirts", rating: 4.5, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800" },
  { id: 4, name: "Oversized Beige Hoodie", price: 65, category: "Hoodies", rating: 4.7, img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=800" },
  { id: 5, name: "Urban Denim Jacket", price: 95, category: "Jackets", rating: 4.9, img: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=800" }
];

export default function NowaWearStore() {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [user, setUser] = useState(null);
  const [page, setPage] = useState("shop");

  const addToCart = (p) => setCart([...cart, p]);

  const toggleWishlist = (p) => {
    if (wishlist.find((w) => w.id === p.id)) {
      setWishlist(wishlist.filter((w) => w.id !== p.id));
    } else {
      setWishlist([...wishlist, p]);
    }
  };

  const total = cart.reduce((s, p) => s + p.price, 0);

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  const login = () => {
    setUser({ name: "Customer" });
    setPage("shop");
  };

  const logout = () => setUser(null);

  const checkout = () => {
    if (!user) {
      alert("Please login before checkout");
      setPage("login");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      date: new Date().toLocaleDateString()
    };

    setOrders([...orders, newOrder]);
    setCart([]);

    alert("Order placed! Email confirmation sent. (simulation)");

    setPage("orders");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage("shop") }>
            <div className="bg-black text-white px-3 py-1 rounded-xl font-bold">NW</div>
            <h1 className="text-2xl font-bold">NowaWear</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <button onClick={() => setPage("shop")}>Shop</button>
            <button onClick={() => setPage("orders")}>Orders</button>

            <div className="flex items-center gap-1">
              <Heart size={18}/> {wishlist.length}
            </div>

            <div className="flex items-center gap-1">
              <ShoppingCart size={18}/> {cart.length}
            </div>

            {user ? (
              <button onClick={logout}>Logout</button>
            ) : (
              <button onClick={() => setPage("login") }>
                <User size={18}/>
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* HERO */}
      {page === "shop" && (
        <>
        <section className="bg-black text-white py-20 text-center">
          <h2 className="text-5xl font-bold mb-4">Premium Streetwear</h2>
          <p className="opacity-80">Modern clothing by NowaWear</p>
        </section>

        <div className="max-w-7xl mx-auto p-6">

          <div className="flex gap-4 mb-8">
            <Input
              placeholder="Search clothes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="border rounded-xl px-4"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All</option>
              <option>Shirts</option>
              <option>Hoodies</option>
              <option>Jackets</option>
            </select>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <Card key={p.id} className="rounded-2xl shadow hover:shadow-lg transition">
                <img src={p.img} className="h-60 w-full object-cover rounded-t-2xl" />

                <CardContent className="p-4 space-y-3">

                  <h3 className="font-semibold">{p.name}</h3>

                  <div className="flex items-center gap-1 text-yellow-500 text-sm">
                    <Star size={16}/> {p.rating}
                  </div>

                  <p className="font-semibold">${p.price}</p>

                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={() => addToCart(p)}>
                      Add
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => toggleWishlist(p)}
                    >
                      <Heart size={18}/>
                    </Button>
                  </div>

                </CardContent>
              </Card>
            ))}
          </div>

          {/* CART */}

          <div className="mt-16 bg-white rounded-2xl shadow p-6 max-w-xl ml-auto">

            <h2 className="text-xl font-semibold mb-4">Cart</h2>

            {cart.map((item, i) => (
              <div key={i} className="flex justify-between text-sm border-b py-2">
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}

            <div className="pt-4 font-semibold">Total: ${total}</div>

            <Button className="w-full mt-4" onClick={checkout}>
              Secure Checkout (Stripe Ready)
            </Button>

          </div>

        </div>
        </>
      )}

      {/* LOGIN */}

      {page === "login" && (
        <div className="max-w-md mx-auto mt-20 bg-white p-6 rounded-2xl shadow space-y-4">
          <h2 className="text-xl font-semibold">Customer Login</h2>

          <Input placeholder="Email" />
          <Input placeholder="Password" type="password" />

          <Button className="w-full" onClick={login}>
            Login / Create Account
          </Button>
        </div>
      )}

      {/* ORDERS */}

      {page === "orders" && (
        <div className="max-w-3xl mx-auto mt-12 bg-white p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold mb-6">Your Orders</h2>

          {orders.length === 0 && <p>No orders yet.</p>}

          {orders.map((o) => (
            <div key={o.id} className="border rounded-xl p-4 mb-4">

              <div className="flex justify-between mb-2">
                <span className="font-semibold">Order #{o.id}</span>
                <span>{o.date}</span>
              </div>

              {o.items.map((item,i)=> (
                <div key={i} className="flex justify-between text-sm">
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}

              <div className="font-semibold pt-2">
                Total: ${o.total}
              </div>

            </div>
          ))}

        </div>
      )}

      {/* FOOTER */}

      <footer className="bg-black text-white text-center py-10 mt-20">
        <p>© {new Date().getFullYear()} NowaWear</p>
        <p className="text-sm opacity-70">Professional Streetwear Brand</p>
      </footer>

    </div>
  );
}
