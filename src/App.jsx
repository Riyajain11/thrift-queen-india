import { useState, useEffect } from "react";
import {
  Search,
  Heart,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import products from "./products.json";
import looks from "./looks.json";
const budgets = [299, 499, 999, 1499];
const categories = [...new Set(products.map((p) => p.category))];
const nav = {
  "/": "Home",
  "/shop": "Shop All",
  "/looks": "Shop the Look",
  "/#guide": "Style Guide",
  "/about": "About",
};
const money = (n) => "₹" + n.toLocaleString("en-IN");
function Logo() {
  return (
    <a className="logo" href="/">
      Thrift Queen<span>India</span>
    </a>
  );
}
function Header({ path, count }) {
  const [open, toggle] = useState(false);
  return (
    <header>
      <div className="wrap flex items-center justify-between relative">
        <button
          className="md:hidden"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Logo />
        <nav className={open ? "flex" : "hidden md:flex"}>
          {Object.entries(nav).map(([url, title]) => (
            <a
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="flex gap-3 md:gap-6">
          <a aria-label="Search" href="/shop#search">
            <Search />
          </a>
          <a aria-label="Saved finds" className="relative" href="/saved">
            <Heart />
            {count > 0 && <sup>{count}</sup>}
          </a>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="copy">
        <div className="tag">
          <i /> The budget edit
        </div>
        <h1>
          Big style.
          <br />
          <em>Small budget.</em>
        </h1>
        <p>
          Handpicked fashion finds for college days, coffee dates and everything
          in between.
        </p>
        <a className="btn" href="/shop">
          Shop all finds <ArrowRight size={19} />
        </a>
      </div>
      <figure>
        <img
          src="/edit.webp"
          alt="Oversized charcoal tee styled with relaxed denim and a brown shoulder bag"
          fetchPriority="high"
        />
        <figcaption>AI styling inspiration</figcaption>
      </figure>
    </section>
  );
}
function Guide() {
  return (
    <section id="guide" className="wrap my-12 scroll-mt-24">
      <div className="grid md:grid-cols-2 gap-8 items-center border rounded-2xl p-6 md:p-12">
        <div className="bg-[#eee5dc] rounded-xl p-8 text-center">
          <BookOpen className="mx-auto mb-5" size={48} strokeWidth={1} />
          <div className="tag">College Glow-Up Series</div>
          <h2 className="my-4">From Basic to Chic 2.0</h2>
          <p>The College Outfit Upgrade Guide</p>
          <p className="mt-4">24-page digital PDF</p>
        </div>
        <div>
          <div className="tag">Digital style guide</div>
          <h2 className="my-3">Style more. Spend less.</h2>
          <p>Build everyday college outfits with a complete seven-day planner, 15 outfit combinations, colour ideas and a printable wardrobe checklist.</p>
          <div className="price my-5">₹149</div>
          <a className="btn" href="https://jainriya.gumroad.com/l/college-outfit-guide" target="_blank" rel="noopener noreferrer">
            Get the guide on Gumroad <ArrowUpRight size={18} />
          </a>
          <p className="note">Digital download. Payment and delivery are handled by Gumroad. Check final price at checkout.</p>
        </div>
      </div>
    </section>
  );
}
function Budgets() {
  return (
    <section className="budget">
      <div className="wrap">
        <h2>Shop by budget</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 grow">
          {budgets.map((b) => (
            <a key={b} href={"/shop?budget=" + b}>
              Under {money(b)} <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const productIllustrations = {"35451365":"<path d=\"M95 48 60 60 25 112 65 137 83 113 83 220 217 220 217 113 235 137 275 112 240 60 205 48 Q150 95 95 48Z\" fill=\"#29282b\"/><path d=\"m112 115 38-23 38 23-38 45z\" fill=\"#c6b7a1\"/>","grey-cargo":"<path d=\"M85 30H215L235 260H157L150 120 143 260H65Z\" fill=\"#77777b\"/><path d=\"M85 100h48v58H80zM167 100h48l5 58h-53z\" fill=\"#99999b\" stroke=\"#555\"/>","black-bag":"<path d=\"M85 125Q70 12 150 22Q230 12 215 125\" fill=\"none\" stroke=\"#292629\" stroke-width=\"12\"/><rect x=\"48\" y=\"112\" width=\"204\" height=\"125\" rx=\"35\" fill=\"#292629\"/><rect x=\"136\" y=\"143\" width=\"28\" height=\"12\" rx=\"3\" fill=\"#c5a36b\"/>","white-sneakers":"<path d=\"M30 170Q80 170 95 105L145 115 165 150 260 180Q280 200 260 220H35Q15 200 30 170Z\" fill=\"#fff\" stroke=\"#b5ada5\" stroke-width=\"3\"/><path d=\"M35 200H265M108 130l45 8m-52 8 55 8m-62 8 65 8\" stroke=\"#b5ada5\" stroke-width=\"4\" fill=\"none\"/>","oval-sunglasses":"<path d=\"M30 120 5 85M270 120l25-35M126 135q24-25 48 0\" stroke=\"#ad874b\" stroke-width=\"7\" fill=\"none\"/><ellipse cx=\"80\" cy=\"140\" rx=\"52\" ry=\"36\" fill=\"#292629\" stroke=\"#ad874b\" stroke-width=\"6\"/><ellipse cx=\"220\" cy=\"140\" rx=\"52\" ry=\"36\" fill=\"#292629\" stroke=\"#ad874b\" stroke-width=\"6\"/>","white-top":"<path d=\"M95 55 60 65 22 220 65 230 95 115 95 195H205V115L235 230 278 220 240 65 205 55Q175 48 150 95Q125 48 95 55Z\" fill=\"#fffdf8\" stroke=\"#c5b8a8\" stroke-width=\"3\"/><path d=\"M115 105v85m15-85v85m40-85v85m15-85v85\" stroke=\"#e4ddd4\" stroke-width=\"3\"/>","beige-trousers":"<path d=\"M85 30H215L245 260H160L150 105 140 260H55Z\" fill=\"#c9ae89\"/><path d=\"M85 50H215M115 60 95 245M185 60l20 185\" stroke=\"#a78b66\" stroke-width=\"3\" fill=\"none\"/>","blue-shirt":"<path d=\"M95 50 45 70 20 150 65 170 85 125 85 205H215V125L235 170 280 150 255 70 205 50Z\" fill=\"#8da9cf\"/><path d=\"m95 50 55 40 55-40-25 65-30-25-30 25z\" fill=\"#c1d1e5\"/><path d=\"M150 90V205\" stroke=\"#627fa8\" stroke-width=\"3\"/>","gold-hoops":"<g fill=\"none\" stroke=\"#b58b3c\" stroke-width=\"15\"><ellipse cx=\"90\" cy=\"145\" rx=\"45\" ry=\"65\"/><ellipse cx=\"210\" cy=\"145\" rx=\"45\" ry=\"65\"/></g><g fill=\"none\" stroke=\"#f2d799\" stroke-width=\"4\"><ellipse cx=\"90\" cy=\"145\" rx=\"45\" ry=\"65\"/><ellipse cx=\"210\" cy=\"145\" rx=\"45\" ry=\"65\"/></g>"};
function ProductIllustration({ product }) {
  return <div className="relative w-full h-full flex items-center justify-center bg-[#f3e9dc]"><svg viewBox="0 0 300 290" role="img" aria-label={product.colour + " fashion illustration, not a product photo"} className="w-full h-full" dangerouslySetInnerHTML={{__html: productIllustrations[product.id] || ""}} /><small className="absolute bottom-2 left-2 bg-white/90 px-2 py-1">Illustration · actual product may differ</small></div>;
}
function Grid({ items, saved, change }) {
  return (
    <>
      <p className="note">
        Affiliate links · We may earn a commission on eligible purchases.
        Confirm prices and availability at the retailer.
      </p>
      <div
        className={
          items.length === 1
            ? "single"
            : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {items.map((p) => (
          <article key={p.id}>
            <div className="picture">
              {p.image ? (
                <><img loading="lazy" src={p.image} alt={p.colour + " styling illustration, not actual product photo"} /><small>AI styling illustration · actual product may differ</small></>
              ) : (
                <ProductIllustration product={p} />
              )}
              <button
                aria-label={"Save " + p.name}
                aria-pressed={saved.includes(p.id)}
                onClick={() => change(p.id)}
              >
                <Heart fill={saved.includes(p.id) ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="info">
              <div className="tag">
                {p.category} · {p.colour} · {p.retailer}
              </div>
              <h3>{p.brand}</h3>
              <p>{p.name}</p>
              <div className="price">
                {money(p.price)} <s>{money(p.original)}</s>{" "}
                <b>{p.discount}% off</b>
              </div>
              <a
                className="btn"
                href={p.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
              >
                Shop Now on {p.retailer} <ArrowUpRight size={18} />
              </a>
              <small>
                Price verified{" "}
                {new Date(p.verified).toLocaleDateString("en-GB", {
                  timeZone: "UTC",
                  dateStyle: "long",
                })}
              </small>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
function Shop(props) {
  const [q, query] = useState(""),
    [cat, category] = useState(""),
    [max, budget] = useState(""),
    [sort, order] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (categories.includes(params.get("category")))
      category(params.get("category"));
    if (budgets.includes(Number(params.get("budget"))))
      budget(params.get("budget"));
    if (location.hash === "#search") document.getElementById("search").focus();
  }, []);
  const items = products.filter(
    (p) =>
      (!cat || cat === p.category) &&
      (!max || p.price < Number(max)) &&
      q
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((w) =>
          [p.name, p.colour, p.category, p.brand, p.retailer, p.id]
            .join(" ")
            .toLowerCase()
            .includes(w),
        ),
  );
  if (sort) items.sort((a, b) => (a.price - b.price) * Number(sort));
  return (
    <>
      <h1>Shop All</h1>
      <div className="filters grid gap-3 grid-cols-2 md:grid-cols-5">
        <input
          className="col-span-2"
          type="search"
          id="search"
          aria-label="Search products"
          placeholder="Search finds, brands, colours…"
          value={q}
          onChange={(e) => query(e.target.value)}
        />
        <select
          aria-label="Category"
          value={cat}
          onChange={(e) => category(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Budget"
          value={max}
          onChange={(e) => budget(e.target.value)}
        >
          <option value="">All budgets</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              Under {money(b)}
            </option>
          ))}
        </select>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="">Featured</option>
          <option value="1">Price ↑</option>
          <option value="-1">Price ↓</option>
        </select>
      </div>
      <div className="flex justify-between items-center">
        <span role="status">
          {items.length
            ? items.length + " find" + (items.length === 1 ? "" : "s")
            : "No matching finds"}
        </span>
        <a className="underline" href="/shop">
          Reset filters
        </a>
      </div>
      {items.length > 0 && <Grid items={items} {...props} />}
    </>
  );
}
function Looks({ home, ...props }) {
  return looks.slice(0, home ? 3 : undefined).map((l) => (
    <section className="look" key={l.name}>
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h3>{l.name}</h3>
        {!l.ids.length && <span className="tag">Coming soon</span>}
      </div>
      <p>{l.tip}</p>
      {l.ids.length > 0 && (
        <Grid
          items={l.ids.map((id) => products.find((p) => p.id === id))}
          {...props}
        />
      )}
    </section>
  ));
}
function Title({ children, url }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2>{children}</h2>
      <a
        className="flex items-center gap-2 shrink-0 underline underline-offset-4"
        href={url}
      >
        View all <ArrowRight size={16} />
      </a>
    </div>
  );
}
const pages = {
  "/about": (
    <>
      <h1>About us</h1>
      <p>
        Thrift Queen India helps Indian students and young women build outfits
        on a budget. We look for pieces you can repeat across campus days,
        weekends and first internships.
      </p>
      <p>
        We curate affordable retail finds, including new clothing. We list the
        price we saw and the date we checked it. You buy directly from the
        retailer.
      </p>
      <a className="btn" href="/shop">
        Explore the edit <ArrowRight />
      </a>
    </>
  ),
  "/disclosure": (
    <>
      <h1>Affiliate disclosure</h1>
      <p>
        We use EarnKaro affiliate links. If you click a shopping link and make
        an eligible purchase, we may receive a commission at no extra cost to
        you.
      </p>
      <p>
        Some outfit inspiration is AI-generated and may differ from linked
        products. AI-generated illustrations represent general styles, not actual retailer photographs. Check photos, sizing, prices,
        stock and return terms on the retailer’s site before ordering.
      </p>
    </>
  ),
  "/privacy": (
    <>
      <h1>Privacy policy</h1>
      <p>
        This storefront has no accounts, checkout or tracking pixels. Saved
        product IDs stay in local storage on this browser until you remove them
        or clear site data. Searches run on your device.
      </p>
      <p>
        Our hosting provider may process IP addresses and request logs to
        deliver and protect the site. Affiliate networks and retailers may use
        cookies or similar tracking to attribute purchases after a click.
        Gumroad, retailers and social platforms apply their own privacy policies when you
        visit them.
      </p>
      <h2>Social Media Automation Hub — Pinterest API</h2>
      <p>Updated 16 December 2026. Thrift Queen India operates this internal tool for its own Pinterest business account. It is not offered to third-party users. API integration is currently under development and live publishing is disabled until authorization and testing are complete.</p>
      <p>Once authorized, the tool is intended to access our own account and board identifiers, Pin content and identifiers, publishing status and aggregate performance metrics. It uses this information only to schedule and publish approved content, prevent duplicate posts, troubleshoot failures and measure our own content performance. It does not seek access to other users' private boards, messages or personal profiles.</p>
      <p>API credentials will be stored in restricted GitHub Secrets, not in public code. Approved content and necessary publication records will be kept in restricted project storage. Pinterest and GitHub process information as necessary to provide their services. We do not sell Pinterest API data or use it for advertising profiles.</p>
      <p>Our intended retention practice is to keep API-derived records only while needed for publishing, reporting or troubleshooting, review them regularly and delete unnecessary records. If authorization is revoked, we will stop API access and remove stored credentials and API-derived data that is no longer required, subject to applicable legal obligations. Account owners can revoke access through Pinterest account settings.</p>
      <p>For privacy questions or deletion requests, contact Thrift Queen India through <a href="https://www.instagram.com/thriftqueenindia16/">our Instagram account</a> or <a href="https://www.pinterest.com/jainriya0732/">our Pinterest profile</a>.</p>
    </>
  ),
};
export default function App({ path }) {
  const [saved, set] = useState([]),
    [error, warn] = useState(false);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("tqi") || "[]");
      if (Array.isArray(ids)) set(ids);
    } catch {
      warn(true);
    }
  }, []);
  function change(id) {
    const next = saved.includes(id)
      ? saved.filter((i) => i !== id)
      : [...saved, id];
    set(next);
    try {
      localStorage.setItem("tqi", JSON.stringify(next));
    } catch {
      warn(true);
    }
  }
  const props = { saved, change },
    favourites = products.filter((p) => saved.includes(p.id));
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <Header count={saved.length} path={path} />
      {error && (
        <p role="alert">
          Browser storage unavailable. Saves will reset on navigation.
        </p>
      )}
      <main id="main">
        {path === "/" ? (
          <>
            <Hero />
            <Guide />
            <Budgets />
            <div className="wrap blockpage">
              <Title url="/shop">Trending finds</Title>
              <Grid
                items={products.filter((p) => p.trending).slice(0, 6)}
                {...props}
              />
              <section className="my-16">
                <h2>Shop by category</h2>
                {categories.map((c) => (
                  <a
                    key={c}
                    className="inline-flex items-center gap-4 mt-4 mr-4 border px-6 py-3 rounded-full"
                    href={"/shop?category=" + encodeURIComponent(c)}
                  >
                    {c}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </section>
              <Title url="/looks">Shop the Look</Title>
              <Looks home {...props} />
            </div>
          </>
        ) : (
          <div className="wrap blockpage">
            {path === "/shop" ? (
              <Shop {...props} />
            ) : path === "/looks" ? (
              <>
                <h1>Shop the Look</h1>
                <Looks {...props} />
              </>
            ) : path === "/saved" ? (
              <>
                <h1>Saved finds</h1>
                {favourites.length ? (
                  <Grid items={favourites} {...props} />
                ) : (
                  <p>
                    No saved finds yet.{" "}
                    <a className="underline" href="/shop">
                      Browse the shop
                    </a>
                  </p>
                )}
              </>
            ) : (
              <div className="prose">
                {pages[path] || (
                  <>
                    <h1>Page not found</h1>
                    <a href="/">Back home</a>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </main>
      <footer>
        <div className="wrap flex flex-wrap justify-between items-center gap-7">
          <Logo />
          <div className="flex flex-wrap gap-5">
            <a href="/about">About us</a>
            <a href="/disclosure">Affiliate disclosure</a>
            <a href="/privacy">Privacy policy</a>
          </div>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/thriftqueenindia16/">
              Instagram ↗
            </a>
            <a href="https://www.pinterest.com/jainriya0732/">Pinterest ↗</a>
          </div>
        </div>
      </footer>
    </>
  );
}
