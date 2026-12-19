"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

const cars = [
  {
    id: 1,
    brand: "Mercedes-Benz",
    model: "E 300 AMG Line",
    year: 2022,
    price: 58900,
    mileage: 28500,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "A’lo",
    location: "Toshkent",
    category: "Sedan",
    image: "/cars/mercedes.jpg",
    badge: "Tavsiya etiladi",
    color: "Qora",
    engine: "2.0 l",
    description:
      "AMG Line komplektatsiyasidagi zamonaviy E-Class. Avtomobil doimiy servis nazoratida bo‘lgan, saloni ozoda va texnik holati a’lo.",
  },
  {
    id: 2,
    brand: "BMW",
    model: "X5 xDrive40i",
    year: 2021,
    price: 73500,
    mileage: 41200,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "A’lo",
    location: "Toshkent",
    category: "SUV",
    image: "/cars/bmw.jpg",
    badge: "Narxi tushdi",
    color: "Kulrang",
    engine: "3.0 l",
    description:
      "Oilaviy safarlar va shahar uchun qulay, kuchli BMW X5. To‘liq uzatma, panoramali tom va boy komplektatsiya.",
  },
  {
    id: 3,
    brand: "Porsche",
    model: "911 Carrera",
    year: 2023,
    price: 148000,
    mileage: 8900,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "Yangi",
    location: "Samarqand",
    category: "Sport",
    image: "/cars/porsche.jpg",
    badge: "Yangi e’lon",
    color: "Oq",
    engine: "3.0 l",
    description:
      "Afsonaviy 911 Carrera. Juda kam yurgan, ideal holatdagi avtomobil, rasmiy servis tarixi va to‘liq hujjatlari mavjud.",
  },
  {
    id: 4,
    brand: "Tesla",
    model: "Model Y Long Range",
    year: 2023,
    price: 46500,
    mileage: 12400,
    fuel: "Elektr",
    transmission: "Avtomat",
    condition: "A’lo",
    location: "Toshkent",
    category: "Elektro",
    image: "/cars/tesla.jpg",
    badge: "Elektro",
    color: "Oq",
    engine: "Dual motor",
    description:
      "Uzoq masofaga mo‘ljallangan elektr krossover. Bir quvvatda 500 km gacha, tezkor quvvatlash va zamonaviy avtopilot.",
  },
  {
    id: 5,
    brand: "Range Rover",
    model: "Velar R-Dynamic",
    year: 2022,
    price: 82900,
    mileage: 19800,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "A’lo",
    location: "Buxoro",
    category: "Luxury",
    image: "/cars/range-rover.jpg",
    badge: "Premium",
    color: "Ko‘k",
    engine: "2.0 l",
    description:
      "Velar’ning o‘ziga xos dizayni va yuqori darajadagi qulayligi. To‘liq uzatma, panoramali tom va premium Meridian audio.",
  },
  {
    id: 6,
    brand: "Audi",
    model: "A6 45 TFSI",
    year: 2020,
    price: 41900,
    mileage: 53600,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "Yaxshi",
    location: "Toshkent",
    category: "Sedan",
    image: "/cars/audi.jpg",
    badge: "Yaxshi narx",
    color: "Kumush",
    engine: "2.0 l",
    description:
      "Audi A6 — biznes klassidagi qulay sedan. Saranjom salon, tejamkor dvigatel va ishonchli quattro uzatma.",
  },
  {
    id: 7,
    brand: "Toyota",
    model: "Land Cruiser 300",
    year: 2022,
    price: 112000,
    mileage: 32200,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "A’lo",
    location: "Farg‘ona",
    category: "SUV",
    image: "/cars/toyota.jpg",
    badge: "Ishonchli tanlov",
    color: "Oq",
    engine: "3.5 l",
    description:
      "Har qanday yo‘lga tayyor Land Cruiser 300. Kuchli 3.5 litrli motor, 4x4 va oilaviy sayohatlar uchun keng salon.",
  },
  {
    id: 8,
    brand: "Chevrolet",
    model: "Malibu 2 Premier",
    year: 2021,
    price: 27800,
    mileage: 44800,
    fuel: "Benzin",
    transmission: "Avtomat",
    condition: "Yaxshi",
    location: "Andijon",
    category: "Sedan",
    image: "/cars/malibu.jpg",
    badge: "Yangi e’lon",
    color: "Qora",
    engine: "2.0 l",
    description:
      "O‘zbekistonda sevimli Malibu 2. Toza salon, tejamkor yurish va qulay kundalik foydalanish uchun ajoyib tanlov.",
  },
];

const categories = [
  { name: "SUV", title: "Krossoverlar", image: "/cars/range-rover.jpg", count: "1 240 ta" },
  { name: "Sedan", title: "Sedanlar", image: "/cars/mercedes.jpg", count: "2 180 ta" },
  { name: "Sport", title: "Sport avtomobillar", image: "/cars/porsche.jpg", count: "320 ta" },
  { name: "Elektro", title: "Elektromobillar", image: "/cars/tesla.jpg", count: "540 ta" },
  { name: "Luxury", title: "Premium", image: "/cars/bmw.jpg", count: "860 ta" },
];

const photo = (path) => path;

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    down: <path d="m6 9 6 6 6-6" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="10" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5M12 3v12" /></>,
    bolt: <path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z" />,
    fuel: <><path d="M3 22V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17" /><path d="M3 12h14M7 7h6M19 8l2 2v8a2 2 0 0 1-4 0v-5" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.4.8l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.8l-1.6.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.7l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.4-.8l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.8l1.6-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 1.6Z" /></>,
  };
  return <svg {...common}>{paths[name] || paths.check}</svg>;
}

function Header({ favoriteCount, onFavorites }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#" className="brand" aria-label="AvtoBozor bosh sahifa">
          <span className="brand-mark"><span /></span>
          <span className="brand-name">avto<span>bozor</span><small>.uz</small></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a onClick={() => setMenuOpen(false)} href="#avtomobillar">Avtomobillar</a>
          <a onClick={() => setMenuOpen(false)} href="#kategoriyalar">Kategoriyalar</a>
          <a onClick={() => setMenuOpen(false)} href="#biz-haqimizda">Biz haqimizda</a>
          <a onClick={() => setMenuOpen(false)} href="#aloqa">Aloqa</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button favorite-head" onClick={onFavorites} aria-label="Saralanganlar">
            <Icon name="heart" size={19} />
            {favoriteCount > 0 && <span className="favorite-count">{favoriteCount}</span>}
          </button>
          <button className="icon-button header-search" onClick={() => document.getElementById("hero-search")?.focus()} aria-label="Qidiruvni ochish"><Icon name="search" size={18} /></button>
          <a href="#sotish" className="button button-dark header-sell" aria-label="Avtomobil sotish"><span className="sell-label">Avtomobil sotish</span><Icon name="arrow" size={16} /></a>
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function CarCard({ car, favorite, onFavorite, onDetails }) {
  return (
    <article className="car-card">
      <button className={`favorite-button ${favorite ? "is-favorite" : ""}`} onClick={() => onFavorite(car.id)} aria-label={favorite ? "Saralanganlardan olib tashlash" : "Saralanganlarga qo‘shish"}>
        <Icon name="heart" size={18} />
      </button>
      <button className="car-image-wrap" onClick={() => onDetails(car)} aria-label={`${car.brand} ${car.model} tafsilotlarini ko‘rish`}>
        <Image className="car-image" src={car.localImage || photo(car.image, 700)} alt={`${car.year} ${car.brand} ${car.model}`} width={900} height={600} unoptimized loading="lazy" />
        <span className="car-badge">{car.badge}</span>
      </button>
      <div className="car-card-content">
        <div className="car-title-row">
          <div><p className="car-make">{car.brand}</p><h3>{car.model}</h3></div>
          <span className="car-year">{car.year}</span>
        </div>
        <div className="car-specs">
          <span><Icon name="fuel" size={15} />{car.fuel}</span>
          <span><Icon name="gear" size={15} />{car.transmission}</span>
          <span><Icon name="pin" size={15} />{car.location}</span>
        </div>
        <div className="car-card-bottom">
          <div><strong>${car.price.toLocaleString("en-US")}</strong><span>{car.mileage.toLocaleString("en-US")} km</span></div>
          <button onClick={() => onDetails(car)} className="card-arrow" aria-label="Batafsil"><Icon name="arrow" size={19} /></button>
        </div>
      </div>
    </article>
  );
}

function CarDetails({ car, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="details-modal" role="dialog" aria-modal="true" aria-labelledby="details-title">
        <button className="modal-close icon-button" onClick={onClose} aria-label="Yopish"><Icon name="close" /></button>
        <Image className="details-image" src={car.localImage || photo(car.image, 1200)} alt={`${car.brand} ${car.model}`} width={1400} height={800} unoptimized />
        <div className="details-content">
          <div className="details-heading"><div><p className="eyebrow">{car.year} · {car.condition} holatda</p><h2 id="details-title">{car.brand} {car.model}</h2></div><strong>${car.price.toLocaleString("en-US")}</strong></div>
          <p className="details-description">{car.description || `${car.brand} ${car.model} — kundalik safarlar uchun qulay va ishonchli avtomobil. Batafsil ma’lumot olish uchun sotuvchi bilan bog‘laning.`}</p>
          <div className="details-spec-grid">
            <span>Yurgan masofasi<strong>{car.mileage.toLocaleString("en-US")} km</strong></span>
            <span>Yoqilg‘i<strong>{car.fuel}</strong></span>
            <span>Uzatma<strong>{car.transmission}</strong></span>
            <span>Dvigatel<strong>{car.engine || "2.0 l"}</strong></span>
            <span>Rangi<strong>{car.color || "Oq"}</strong></span>
            <span>Joylashuv<strong>{car.location}</strong></span>
          </div>
          <div className="seller-card">
            <span className="seller-avatar">AB</span>
            <div><strong>AvtoBozor tekshirgan sotuvchi</strong><span><Icon name="check" size={14} /> Shaxs tasdiqlangan</span></div>
            <a href="tel:+998901234567" className="button button-dark"><Icon name="phone" size={16} /> Bog‘lanish</a>
          </div>
        </div>
      </section>
    </div>
  );
}

function AppFooter() {
  return (
    <footer className="footer" id="aloqa">
      <div className="footer-main">
        <div className="footer-about">
          <a href="#" className="brand footer-brand"><span className="brand-mark"><span /></span><span className="brand-name">avto<span>bozor</span><small>.uz</small></span></a>
          <p>O‘zbekistonda avtomobil xarid qilish va sotishning ishonchli manzili.</p>
          <a href="tel:+998901234567" className="footer-phone"><Icon name="phone" size={16} /> +998 90 123 45 67</a>
        </div>
        <div className="footer-links"><strong>Xaridorlarga</strong><a href="#avtomobillar">Avtomobillar</a><a href="#kategoriyalar">Kategoriyalar</a><a href="#sotish">E’lon berish</a></div>
        <div className="footer-links"><strong>Kompaniya</strong><a href="#biz-haqimizda">Biz haqimizda</a><a href="#biz-haqimizda">Xavfsiz xarid</a><a href="#aloqa">Bog‘lanish</a></div>
        <div className="footer-note"><span className="footer-note-icon"><Icon name="shield" size={20} /></span><strong>Ishonchli xarid</strong><p>Har bir e’lon tekshiruvdan o‘tadi. Xavfsiz va ishonchli savdo — bizning ustuvorligimiz.</p></div>
      </div>
      <div className="footer-bottom"><span>© 2025 AvtoBozor. Barcha huquqlar himoyalangan.</span><span>O‘zbekiston bo‘ylab avtomobil bozori</span></div>
    </footer>
  );
}

export default function Home() {
  const [listings, setListings] = useState(cars);
  const [favorites, setFavorites] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ brand: "", fuel: "", transmission: "", year: "", minPrice: "", maxPrice: "", condition: "" });
  const [selectedCar, setSelectedCar] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [formNotice, setFormNotice] = useState("");

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      return current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    });
  };

  const filteredCars = useMemo(() => listings.filter((car) => {
    const text = `${car.brand} ${car.model}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase()))
      && (activeCategory === "Barchasi" || car.category === activeCategory)
      && (!onlyFavorites || favorites.includes(car.id))
      && (!filters.brand || car.brand === filters.brand)
      && (!filters.fuel || car.fuel === filters.fuel)
      && (!filters.transmission || car.transmission === filters.transmission)
      && (!filters.condition || car.condition === filters.condition)
      && (!filters.year || car.year >= Number(filters.year))
      && (!filters.minPrice || car.price >= Number(filters.minPrice))
      && (!filters.maxPrice || car.price <= Number(filters.maxPrice));
  }), [listings, query, activeCategory, onlyFavorites, favorites, filters]);

  const updateFilter = (name, value) => setFilters((current) => ({ ...current, [name]: value }));

  const handleSell = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("image");
    const newCar = {
      id: Date.now(),
      brand: data.get("brand"),
      model: data.get("model"),
      year: Number(data.get("year")),
      price: Number(data.get("price")),
      mileage: Number(data.get("mileage")) || 0,
      fuel: data.get("fuel"),
      transmission: data.get("transmission"),
      condition: data.get("condition"),
      location: data.get("location"),
      category: data.get("category") || "Sedan",
      image: "/cars/malibu.jpg",
      badge: "Yangi e’lon",
      description: data.get("description"),
    };
    const addCar = (localImage) => {
      setListings((current) => [{ ...newCar, localImage }, ...current]);
      setActiveCategory("Barchasi");
      setOnlyFavorites(false);
      setQuery("");
      setFilters({ brand: "", fuel: "", transmission: "", year: "", minPrice: "", maxPrice: "", condition: "" });
      setFormNotice("E’loningiz ushbu sahifada ko‘rsatildi. Backend ulanmaganligi sababli u faqat shu sessiyada saqlanadi.");
      form.reset();
      document.getElementById("avtomobillar")?.scrollIntoView({ behavior: "smooth" });
    };
    if (file instanceof File && file.size > 0) {
      const reader = new FileReader();
      reader.onload = () => addCar(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => setFormNotice("Rasmni o‘qib bo‘lmadi. Boshqa rasm tanlab qayta urinib ko‘ring.");
      reader.readAsDataURL(file);
    } else {
      addCar("");
    }
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    setOnlyFavorites(false);
    document.getElementById("avtomobillar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header favoriteCount={favorites.length} onFavorites={() => { setOnlyFavorites((value) => !value); document.getElementById("avtomobillar")?.scrollIntoView({ behavior: "smooth" }); }} />
      <main>
        <section className="hero">
          <div className="hero-photo" />
          <div className="hero-shade" />
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="hero-kicker"><span /> O‘ZBEKISTONNING AVTOMOBIL BOZORI</span>
              <h1>Orzuingizdagi avtomobilni <span>toping.</span></h1>
              <p>Minglab tekshirilgan e’lonlar orasidan o‘zingizga mos avtomobilni tanlang. Ishonchli, oson va bir joyda.</p>
              <a className="button button-light" href="#avtomobillar">Avtomobillarni ko‘rish <Icon name="arrow" size={17} /></a>
            </div>
            <div className="hero-proof"><span className="proof-stars">★★★★★</span><strong>4.9 / 5</strong><span>Xaridorlar bahosi</span><i /></div>
          </div>
          <form className="search-panel" onSubmit={(event) => { event.preventDefault(); setOnlyFavorites(false); document.getElementById("avtomobillar")?.scrollIntoView({ behavior: "smooth" }); }}>
            <div className="search-field search-query"><label htmlFor="hero-search">Nimani izlayapsiz?</label><div><Icon name="search" size={18} /><input id="hero-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Marka yoki model..." /></div></div>
            <div className="search-field"><label htmlFor="hero-brand">Marka</label><select id="hero-brand" value={filters.brand} onChange={(event) => updateFilter("brand", event.target.value)}><option value="">Barcha markalar</option>{[...new Set(listings.map((car) => car.brand))].map((brand) => <option key={brand}>{brand}</option>)}</select></div>
            <div className="search-field"><label htmlFor="hero-price">Narx chegarasi</label><select id="hero-price" value={filters.maxPrice} onChange={(event) => updateFilter("maxPrice", event.target.value)}><option value="">Istalgan narx</option><option value="30000">$30 000 gacha</option><option value="50000">$50 000 gacha</option><option value="80000">$80 000 gacha</option><option value="100000">$100 000 gacha</option></select></div>
            <button type="submit" className="button button-blue search-submit"><Icon name="search" size={18} /><span>Avtomobil topish</span></button>
          </form>
        </section>

        <section className="categories-section section-wrap" id="kategoriyalar">
          <div className="section-heading">
            <div><span className="eyebrow">O‘ZINGIZGA MOSINI TANLANG</span><h2>Har qanday didga <span>mos avtomobil</span></h2></div>
            <a href="#avtomobillar" className="text-link">Barcha avtomobillar <Icon name="arrow" size={17} /></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button key={category.name} onClick={() => selectCategory(category.name)} className={`category-card ${activeCategory === category.name ? "category-active" : ""}`}>
                <Image src={photo(category.image, 560)} alt={category.title} width={600} height={400} unoptimized loading="lazy" />
                <span className="category-overlay" />
                <span className="category-content"><strong>{category.title}</strong><small>{category.count} <Icon name="arrow" size={15} /></small></span>
              </button>
            ))}
          </div>
        </section>

        <section className="inventory-section" id="avtomobillar">
          <div className="section-wrap">
            <div className="section-heading inventory-heading">
              <div><span className="eyebrow">SIZ UCHUN TANLAB OLINDI</span><h2>{onlyFavorites ? "Saralangan avtomobillar" : "Tanlangan avtomobillar"}</h2><p className="section-subtitle">Sifatli, tekshirilgan va o‘z egasini kutayotgan e’lonlar.</p></div>
              <button className={`view-favorites ${onlyFavorites ? "active" : ""}`} onClick={() => setOnlyFavorites((value) => !value)}><Icon name="heart" size={17} />Saralanganlar{favorites.length > 0 && <span>{favorites.length}</span>}</button>
            </div>
            <div className="filter-toolbar">
              <div className="filter-tabs">
                {["Barchasi", "SUV", "Sedan", "Sport", "Elektro", "Luxury"].map((item) => <button key={item} onClick={() => { setActiveCategory(item); setOnlyFavorites(false); }} className={activeCategory === item && !onlyFavorites ? "selected" : ""}>{item === "Barchasi" ? "Barchasi" : item === "SUV" ? "Krossover" : item === "Sport" ? "Sport" : item === "Elektro" ? "Elektro" : item === "Luxury" ? "Premium" : item}</button>)}
              </div>
              <button className={`advanced-toggle ${mobileFiltersOpen ? "active" : ""}`} onClick={() => setMobileFiltersOpen((value) => !value)}><Icon name="gear" size={17} />Filtrlar <Icon name="down" size={14} /></button>
            </div>
            <div className={`advanced-filters ${mobileFiltersOpen ? "filters-visible" : ""}`}>
              <label>Marka<select value={filters.brand} onChange={(event) => updateFilter("brand", event.target.value)}><option value="">Barcha markalar</option>{[...new Set(listings.map((car) => car.brand))].map((brand) => <option key={brand}>{brand}</option>)}</select></label>
              <label>Yil, dan<select value={filters.year} onChange={(event) => updateFilter("year", event.target.value)}><option value="">Har qanday</option>{[2024, 2023, 2022, 2021, 2020].map((year) => <option key={year} value={year}>{year}</option>)}</select></label>
              <label>Yoqilg‘i<select value={filters.fuel} onChange={(event) => updateFilter("fuel", event.target.value)}><option value="">Barcha turlar</option>{["Benzin", "Elektr", "Dizel", "Gibrid"].map((fuel) => <option key={fuel}>{fuel}</option>)}</select></label>
              <label>Uzatma<select value={filters.transmission} onChange={(event) => updateFilter("transmission", event.target.value)}><option value="">Barchasi</option><option>Avtomat</option><option>Mexanika</option></select></label>
              <label>Holati<select value={filters.condition} onChange={(event) => updateFilter("condition", event.target.value)}><option value="">Barchasi</option><option>A’lo</option><option>Yaxshi</option><option>Yangi</option></select></label>
              <label>Eng kam narx<input aria-label="Eng kam narx" type="number" min="0" placeholder="$ dan" value={filters.minPrice} onChange={(event) => updateFilter("minPrice", event.target.value)} /></label>
              <label>Eng yuqori narx<input aria-label="Eng yuqori narx" type="number" min="0" placeholder="$ gacha" value={filters.maxPrice} onChange={(event) => updateFilter("maxPrice", event.target.value)} /></label>
              <button className="clear-filters" onClick={() => { setFilters({ brand: "", fuel: "", transmission: "", year: "", minPrice: "", maxPrice: "", condition: "" }); setQuery(""); setActiveCategory("Barchasi"); setOnlyFavorites(false); }}>Tozalash</button>
            </div>
            <div className="results-meta"><span><strong>{filteredCars.length}</strong> ta avtomobil topildi</span><span><Icon name="shield" size={15} /> Barcha e’lonlar tekshirilgan</span></div>
            {filteredCars.length ? <div className="car-grid">{filteredCars.map((car) => <CarCard key={car.id} car={car} favorite={favorites.includes(car.id)} onFavorite={toggleFavorite} onDetails={setSelectedCar} />)}</div> : <div className="empty-results"><span><Icon name="search" size={23} /></span><h3>Avtomobil topilmadi</h3><p>Qidiruv yoki filtrlarni o‘zgartirib qayta urinib ko‘ring.</p><button className="button button-dark" onClick={() => { setFilters({ brand: "", fuel: "", transmission: "", year: "", minPrice: "", maxPrice: "", condition: "" }); setQuery(""); setActiveCategory("Barchasi"); setOnlyFavorites(false); }}>Filtrlarni tozalash</button></div>}
            <div className="browse-more"><span>Istaganingizni topmadingizmi?</span><a href="#sotish">Yangi e’lonlar qo‘shilmoqda <Icon name="arrow" size={16} /></a></div>
          </div>
        </section>

        <section className="latest-section section-wrap" id="yangi-elonlar">
          <div className="section-heading">
            <div><span className="eyebrow">BOZORDAGI ENG SO‘NGGI</span><h2>Yangi e’lonlar</h2><p className="section-subtitle">Yaqinda joylangan, diqqatga sazovor avtomobillar.</p></div>
            <a href="#avtomobillar" className="text-link">Barcha e’lonlar <Icon name="arrow" size={17} /></a>
          </div>
          <div className="car-grid">
            {[...listings].sort((first, second) => second.id - first.id).slice(0, 4).map((car) => <CarCard key={`latest-${car.id}`} car={car} favorite={favorites.includes(car.id)} onFavorite={toggleFavorite} onDetails={setSelectedCar} />)}
          </div>
        </section>

        <section className="trust-section section-wrap" id="biz-haqimizda">
          <div className="trust-intro"><span className="eyebrow">AVTOBOZOR AFZALLIKLARI</span><h2>Yaxshi tanlov.<br /><span>To‘g‘ri manzil.</span></h2><p>Avtomobil qidirishdan tortib xarid qilishgacha — har qadamda sizga ishonchli hamroh bo‘lamiz.</p><a href="#avtomobillar" className="text-link">Ko‘proq avtomobil ko‘rish <Icon name="arrow" size={17} /></a></div>
          <div className="trust-grid">
            <article className="trust-card"><span className="trust-icon"><Icon name="shield" size={23} /></span><strong>Tekshirilgan e’lonlar</strong><p>Har bir e’lon va sotuvchi sinchiklab tekshiriladi.</p></article>
            <article className="trust-card"><span className="trust-icon"><Icon name="chat" size={23} /></span><strong>Bevosita aloqa</strong><p>Sotuvchi bilan ortiqcha vositachilarsiz bog‘laning.</p></article>
            <article className="trust-card"><span className="trust-icon"><Icon name="search" size={23} /></span><strong>Oson qidiruv</strong><p>Aqlli filtrlar bilan mos avtomobilni tez toping.</p></article>
            <article className="trust-card"><span className="trust-icon"><Icon name="star" size={23} /></span><strong>Ishonchli xizmat</strong><p>Xaridingizning har bosqichida ko‘mak beramiz.</p></article>
          </div>
          <div className="trust-stats"><div><strong>12 000<span>+</span></strong><span>Faol e’lonlar</span></div><div><strong>8 500<span>+</span></strong><span>Mamnun xaridorlar</span></div><div><strong>98<span>%</span></strong><span>Ijobiy fikrlar</span></div><div><strong>24<span>/7</span></strong><span>Qo‘llab-quvvatlash</span></div></div>
        </section>

        <section className="sell-section" id="sotish">
          <div className="sell-layout section-wrap">
            <div className="sell-intro"><span className="eyebrow">TEZ, OSON VA ISHONCHLI</span><h2>Avtomobilingizni <span>soting.</span></h2><p>E’loningizni bir necha daqiqada joylang va minglab xaridorlarga yetib boring.</p>
              <div className="sell-benefit"><span><Icon name="check" size={18} /></span><div><strong>Bepul e’lon berish</strong><small>Hech qanday yashirin to‘lovlarsiz</small></div></div>
              <div className="sell-benefit"><span><Icon name="bolt" size={18} /></span><div><strong>Tez natija</strong><small>Avtomobilingizni kerakli xaridorga ko‘rsating</small></div></div>
              <div className="sell-benefit"><span><Icon name="shield" size={18} /></span><div><strong>Ishonchli xaridorlar</strong><small>Tekshirilgan va faol foydalanuvchilar</small></div></div>
            </div>
            <form className="sell-form" onSubmit={handleSell}>
              <div className="form-heading"><div><span className="eyebrow">BIRINCHI QADAM</span><h3>E’lon joylashtirish</h3></div><span className="form-step">01 <i /> 02</span></div>
              <div className="form-row"><label>Marka<input name="brand" required placeholder="Masalan, Chevrolet" /></label><label>Model<input name="model" required placeholder="Masalan, Malibu" /></label></div>
              <div className="form-row"><label>Ishlab chiqarilgan yil<select name="year" required defaultValue=""><option value="" disabled>Yilni tanlang</option>{Array.from({ length: 25 }, (_, index) => 2025 - index).map((year) => <option key={year}>{year}</option>)}</select></label><label>Narxi (USD)<input name="price" type="number" min="1" required placeholder="Masalan, 25 000" /></label></div>
              <div className="form-row"><label>Yurgan masofasi (km)<input name="mileage" type="number" min="0" placeholder="Masalan, 35 000" /></label><label>Joylashuv<input name="location" required placeholder="Masalan, Toshkent" /></label></div>
              <div className="form-row"><label>Yoqilg‘i turi<select name="fuel" defaultValue="Benzin"><option>Benzin</option><option>Elektr</option><option>Dizel</option><option>Gibrid</option></select></label><label>Uzatma<select name="transmission" defaultValue="Avtomat"><option>Avtomat</option><option>Mexanika</option></select></label></div>
              <div className="form-row"><label>Avtomobil turi<select name="category" defaultValue="Sedan"><option value="SUV">Krossover</option><option value="Sedan">Sedan</option><option value="Sport">Sport avtomobil</option><option value="Elektro">Elektromobil</option><option value="Luxury">Premium</option></select></label><label>Holati<select name="condition" defaultValue="Yaxshi"><option>Yangi</option><option>A’lo</option><option>Yaxshi</option></select></label></div>
              <label className="description-label">Qisqacha tavsif<textarea name="description" rows="2" placeholder="Avtomobilingiz haqida qisqacha yozing..." /></label>
              <label className="upload-field"><input name="image" type="file" accept="image/*" /><span className="upload-icon"><Icon name="upload" size={20} /></span><span><strong>Avtomobil rasmini yuklang</strong><small>JPG yoki PNG · ixtiyoriy</small></span><Icon className="upload-arrow" name="arrow" size={18} /></label>
              <button type="submit" className="button button-dark publish-button">E’lonni joylashtirish <Icon name="arrow" size={17} /></button>
              {formNotice && <p className="form-notice" role="status">{formNotice}</p>}
              <p className="form-disclaimer">E’lon berish orqali foydalanish shartlariga rozilik bildirasiz.</p>
            </form>
          </div>
        </section>

        <section className="closing-cta section-wrap"><div className="cta-pattern" /><span className="cta-icon"><Icon name="bolt" size={22} /></span><div><span className="eyebrow">AVTOBOZOR BILAN OSON</span><h2>Keyingi avtomobilingiz <span>shu yerdan boshlanadi.</span></h2></div><a href="#avtomobillar" className="button button-light">Avtomobil topish <Icon name="arrow" size={17} /></a></section>
      </main>
      <AppFooter />
      {selectedCar && <CarDetails car={selectedCar} onClose={() => setSelectedCar(null)} />}
    </>
  );
}
