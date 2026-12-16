import { useEffect, useState } from "react";
import {
  LayoutDashboard, TrendingUp, BriefcaseBusiness,
  Bookmark, Compass, GraduationCap, Settings,
  Search, Bell, Sun, Moon, ArrowUpRight,
  ArrowDownRight, Wallet, Eye, Menu, X, Plus,
  BookmarkCheck, SlidersHorizontal, ShieldCheck,
  Target, Zap
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

import "./App.css";

const navItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Explore", icon: Compass },
  { name: "Portfolio", icon: BriefcaseBusiness },
  { name: "Watchlist", icon: Bookmark },
  { name: "AI Mentor", icon: GraduationCap },
];

const stocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: "1,542.80", change: "+1.24%", up: true },
  { symbol: "TCS", name: "Tata Consultancy Services", price: "3,214.50", change: "-0.42%", up: false },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: "1,876.20", change: "+0.86%", up: true },
  { symbol: "INFY", name: "Infosys Limited", price: "1,498.65", change: "+0.32%", up: true },
];

const exploreStocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", price: 1542.80, change: 1.24 },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "IT", price: 3214.50, change: -0.42 },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking", price: 1876.20, change: 0.86 },
  { symbol: "INFY", name: "Infosys Limited", sector: "IT", price: 1498.65, change: 0.32 },
  { symbol: "ICICIBANK", name: "ICICI Bank", sector: "Banking", price: 1298.40, change: 1.08 },
  { symbol: "ITC", name: "ITC Limited", sector: "FMCG", price: 418.25, change: -0.15 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom", price: 1842.10, change: 0.74 },
  { symbol: "TATAMOTORS", name: "Tata Motors", sector: "Auto", price: 728.35, change: -1.16 },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", sector: "Pharma", price: 1764.90, change: 1.52 },
  { symbol: "LT", name: "Larsen & Toubro", sector: "Industrials", price: 3688.00, change: 0.61 },
  { symbol: "MARUTI", name: "Maruti Suzuki", sector: "Auto", price: 12450.00, change: -0.28 },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "FMCG", price: 2386.75, change: 0.19 },
];

const sectors = [
  "All sectors", "Banking", "IT", "Energy", "FMCG",
  "Auto", "Telecom", "Pharma", "Industrials"
];

const money = (value) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;

const chartData = {
  "1D": [
    { label: "09:15", value: 123800 },
    { label: "10:00", value: 124100 },
    { label: "11:00", value: 123950 },
    { label: "12:00", value: 124350 },
    { label: "13:00", value: 124200 },
    { label: "14:00", value: 124550 },
    { label: "15:00", value: 124400 },
    { label: "15:30", value: 124850 },
  ],
  "1W": [
    { label: "Mon", value: 122900 },
    { label: "Tue", value: 123450 },
    { label: "Wed", value: 123100 },
    { label: "Thu", value: 124000 },
    { label: "Fri", value: 123800 },
    { label: "Sat", value: 124200 },
    { label: "Sun", value: 124850 },
  ],
  "1M": [
    { label: "Nov 20", value: 119500 },
    { label: "Nov 24", value: 120800 },
    { label: "Nov 28", value: 120100 },
    { label: "Dec 02", value: 121700 },
    { label: "Dec 06", value: 122400 },
    { label: "Dec 10", value: 123100 },
    { label: "Dec 13", value: 123900 },
    { label: "Dec 16", value: 124850 },
  ],
  "1Y": [
    { label: "Jan", value: 108000 },
    { label: "Feb", value: 111500 },
    { label: "Mar", value: 109800 },
    { label: "Apr", value: 113200 },
    { label: "May", value: 115600 },
    { label: "Jun", value: 117100 },
    { label: "Jul", value: 116400 },
    { label: "Aug", value: 119200 },
    { label: "Sep", value: 120500 },
    { label: "Oct", value: 121300 },
    { label: "Nov", value: 122800 },
    { label: "Dec", value: 124850 },
  ],
  "ALL": [
    { label: "2022", value: 85000 },
    { label: "2023", value: 92000 },
    { label: "2024", value: 101000 },
    { label: "Jan 25", value: 108000 },
    { label: "Apr 25", value: 113200 },
    { label: "Jul 25", value: 116400 },
    { label: "Oct 25", value: 121300 },
    { label: "Dec 26", value: 124850 },
  ],
};

const ranges = ["1D", "1W", "1M", "1Y", "ALL"];

const mentors = [
  {
    id: "Conservative",
    title: "The Protector",
    subtitle: "Capital preservation",
    description: "Prioritises business stability, balance-sheet strength and downside risk.",
    focus: ["Lower volatility", "Stable businesses", "Risk control"],
    color: "mentor-green",
    icon: "shield",
  },
  {
    id: "Growth",
    title: "The Builder",
    subtitle: "Long-term growth",
    description: "Looks for businesses with strong expansion potential and durable demand.",
    focus: ["Revenue growth", "Scalable business", "Long-term potential"],
    color: "mentor-blue",
    icon: "growth",
  },
  {
    id: "Value",
    title: "The Value Hunter",
    subtitle: "Price vs. business value",
    description: "Looks for reasonable valuations and a margin of safety.",
    focus: ["Valuation", "Business fundamentals", "Margin of safety"],
    color: "mentor-amber",
    icon: "value",
  },
  {
    id: "Momentum",
    title: "The Trend Follower",
    subtitle: "Market momentum",
    description: "Studies price direction and recent market strength, while watching reversals.",
    focus: ["Price trend", "Relative strength", "Trend reversals"],
    color: "mentor-purple",
    icon: "momentum",
  },
];

const mentorNotes = {
  Conservative: {
    headline: "Stability and downside risk come first",
    stance: "REVIEW CAREFULLY",
    points: [
      "Check debt levels, cash flows and consistency of earnings before considering a position.",
      "A positive daily price move alone does not establish business quality.",
      "Decide in advance how much portfolio exposure you are comfortable with.",
    ],
    risk: "A stable-looking company can still be expensive or face sector-specific risks.",
  },
  Growth: {
    headline: "Look for durable growth, not just a rising price",
    stance: "RESEARCH FURTHER",
    points: [
      "Study revenue and profit growth across multiple years, not a single period.",
      "Check whether the company can sustain growth without excessive borrowing.",
      "Compare valuation with realistic future growth expectations.",
    ],
    risk: "High expectations can already be reflected in the share price; growth can slow.",
  },
  Value: {
    headline: "A good business is not automatically a good bargain",
    stance: "CHECK VALUATION",
    points: [
      "Compare valuation ratios with the company's own history and relevant peers.",
      "Understand cash generation, debt and the quality of reported earnings.",
      "Look for a margin of safety rather than relying on a low share price alone.",
    ],
    risk: "A stock may look cheap because its business outlook is deteriorating.",
  },
  Momentum: {
    headline: "Trend strength needs confirmation and risk limits",
    stance: "WATCH THE TREND",
    points: [
      "Review price trend, trading volume and relative performance over more than one timeframe.",
      "Avoid treating one positive session as proof of a sustained trend.",
      "Define an exit or review level before taking any hypothetical position.",
    ],
    risk: "Momentum can reverse quickly, especially around news and volatile market sessions.",
  },
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <span>{label}</span>
      <strong>
        ₹{Number(payload[0].value).toLocaleString("en-IN", {
          maximumFractionDigits: 0,
        })}
      </strong>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("investmap-theme") !== "light"
  );

  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState("1M");
  const [stockQuery, setStockQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("All sectors");
  const [stockFilter, setStockFilter] = useState("All stocks");

  const [watchlist, setWatchlist] = useState([
    "RELIANCE", "TCS", "HDFCBANK"
  ]);

  const [selectedStock, setSelectedStock] = useState(null);

  // AI MENTOR DEMO STATE
  const [selectedMentor, setSelectedMentor] = useState("Growth");
  const [mentorStock, setMentorStock] = useState("RELIANCE");
  const [mentorAnalysis, setMentorAnalysis] = useState(false);

  // PORTFOLIO HOLDINGS
  const [holdings, setHoldings] = useState([
    { symbol: "RELIANCE", quantity: 10, avgPrice: 1480 },
    { symbol: "TCS", quantity: 5, avgPrice: 3100 },
    { symbol: "HDFCBANK", quantity: 12, avgPrice: 1800 },
    { symbol: "INFY", quantity: 8, avgPrice: 1450 },
  ]);

  const [newSymbol, setNewSymbol] = useState("RELIANCE");
  const [newQuantity, setNewQuantity] = useState("");
  const [newAvgPrice, setNewAvgPrice] = useState("");

  const portfolioHoldings = holdings.map((holding) => {
    const stock = exploreStocks.find(
      (item) => item.symbol === holding.symbol
    );

    const currentPrice = stock?.price ?? holding.avgPrice;
    const invested = holding.quantity * holding.avgPrice;
    const currentValue = holding.quantity * currentPrice;
    const profit = currentValue - invested;

    return {
      ...holding,
      name: stock?.name ?? holding.symbol,
      currentPrice,
      invested,
      currentValue,
      profit,
      returnPercent: invested ? (profit / invested) * 100 : 0,
    };
  });

  const totalInvested = portfolioHoldings.reduce(
    (sum, item) => sum + item.invested, 0
  );

  const totalValue = portfolioHoldings.reduce(
    (sum, item) => sum + item.currentValue, 0
  );

  const totalProfit = totalValue - totalInvested;

  const addHolding = () => {
    const quantity = Number(newQuantity);
    const avgPrice = Number(newAvgPrice);

    if (!quantity || quantity <= 0 || !avgPrice || avgPrice <= 0) {
      alert("Please enter a valid quantity and average price.");
      return;
    }

    setHoldings((current) => {
      const existing = current.find(
        (item) => item.symbol === newSymbol
      );

      if (existing) {
        return current.map((item) =>
          item.symbol === newSymbol
            ? {
                ...item,
                avgPrice:
                  (item.quantity * item.avgPrice + quantity * avgPrice) /
                  (item.quantity + quantity),
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [...current, { symbol: newSymbol, quantity, avgPrice }];
    });

    setNewQuantity("");
    setNewAvgPrice("");
  };

  const removeHolding = (symbol) => {
    setHoldings((current) =>
      current.filter((item) => item.symbol !== symbol)
    );
  };

  useEffect(() => {
    localStorage.setItem("investmap-theme", dark ? "dark" : "light");
  }, [dark]);

  const changePage = (name) => {
    setActive(name);
    setMobileOpen(false);
  };

  const currentData = chartData[selectedRange];

  const visibleStocks = exploreStocks.filter((stock) => {
    const matchesQuery = `${stock.symbol} ${stock.name}`
      .toLowerCase()
      .includes(stockQuery.toLowerCase());

    const matchesSector =
      selectedSector === "All sectors" ||
      stock.sector === selectedSector;

    const matchesFilter = active === "Watchlist"
      ? watchlist.includes(stock.symbol)
      : stockFilter === "All stocks" ||
        (stockFilter === "Gainers" && stock.change > 0) ||
        (stockFilter === "Losers" && stock.change < 0) ||
        (stockFilter === "Watchlist" &&
          watchlist.includes(stock.symbol));

    return matchesQuery && matchesSector && matchesFilter;
  });

  const toggleWatchlist = (symbol) => {
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  };

  return (
    <div className={dark ? "app dark" : "app light"}>
      {mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">I</div>
          <span>
            invest<span className="brand-accent">map</span>
          </span>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${active === name ? "active" : ""}`}
              onClick={() => changePage(name)}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-label">PREFERENCES</div>

          <button className="nav-item">
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <strong>My Account</strong>
              <small>Personal investor</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> {active}
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input placeholder="Search stocks..." />
              <kbd>⌘ K</kbd>
            </label>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <button
              className="icon-button"
              aria-label="Toggle theme"
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </header>

        <div className="content">
          {active === "Explore" || active === "Watchlist" ? (
            <section className="explore-page">
              <div className="explore-heading">
                <div>
                  <p className="eyebrow">MARKET DISCOVERY</p>
                  <h1>
                    {active === "Watchlist"
                      ? "Your watchlist"
                      : "Explore stocks"}
                  </h1>
                  <p className="muted">
                    Discover companies, compare market movement and build your watchlist.
                  </p>
                </div>

                <span className="demo-pill">
                  <span className="status-dot" /> Demo market data
                </span>
              </div>

              <div className="explore-toolbar">
                <label className="explore-search">
                  <Search size={17} />
                  <input
                    value={stockQuery}
                    onChange={(event) => setStockQuery(event.target.value)}
                    placeholder="Search by company or symbol..."
                  />
                  {stockQuery && (
                    <button
                      onClick={() => setStockQuery("")}
                      aria-label="Clear search"
                    >
                      <X size={15} />
                    </button>
                  )}
                </label>

                <label className="sector-select-wrap">
                  <SlidersHorizontal size={15} />
                  <select
                    value={selectedSector}
                    onChange={(event) => setSelectedSector(event.target.value)}
                  >
                    {sectors.map((sector) => (
                      <option key={sector}>{sector}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="explore-filters">
                {(active === "Watchlist"
                  ? ["Watchlist"]
                  : ["All stocks", "Gainers", "Losers", "Watchlist"]
                ).map((filter) => (
                  <button
                    key={filter}
                    className={stockFilter === filter ? "filter-active" : ""}
                    onClick={() => setStockFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}

                <span className="results-count">
                  {visibleStocks.length} stocks
                </span>
              </div>

              <div className="explore-table-card">
                <div className="explore-table-head">
                  <span>COMPANY</span>
                  <span>SECTOR</span>
                  <span>PRICE</span>
                  <span>DAY CHANGE</span>
                  <span>WATCHLIST</span>
                </div>

                {visibleStocks.length ? (
                  visibleStocks.map((stock) => (
                    <div className="explore-stock-row" key={stock.symbol}>
                      <button
                        className="explore-company"
                        onClick={() => setSelectedStock(stock)}
                      >
                        <span className="explore-symbol">
                          {stock.symbol.slice(0, 2)}
                        </span>
                        <span>
                          <strong>{stock.symbol}</strong>
                          <small>{stock.name}</small>
                        </span>
                      </button>

                      <span className="sector-cell">{stock.sector}</span>

                      <strong className="price-cell">
                        {money(stock.price)}
                      </strong>

                      <span
                        className={
                          stock.change >= 0
                            ? "positive change-cell"
                            : "negative change-cell"
                        }
                      >
                        {stock.change > 0 ? "+" : ""}
                        {stock.change.toFixed(2)}%
                      </span>

                      <button
                        className={`watch-toggle ${
                          watchlist.includes(stock.symbol) ? "watching" : ""
                        }`}
                        onClick={() => toggleWatchlist(stock.symbol)}
                        aria-label={`Toggle ${stock.symbol} watchlist`}
                      >
                        {watchlist.includes(stock.symbol)
                          ? <BookmarkCheck size={17} />
                          : <Plus size={17} />}
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="empty-stocks">
                    No stocks match your search. Try another company or filter.
                  </div>
                )}

                <div className="demo-note">
                  Illustrative prices for interface development only.
                  Not live NSE/BSE market data.
                </div>
              </div>

              {selectedStock && (
                <div
                  className="stock-detail-backdrop"
                  onClick={() => setSelectedStock(null)}
                >
                  <section
                    className="stock-detail-panel"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      className="detail-close"
                      onClick={() => setSelectedStock(null)}
                      aria-label="Close stock details"
                    >
                      <X size={18} />
                    </button>

                    <p className="eyebrow">STOCK SNAPSHOT · DEMO DATA</p>
                    <h2>{selectedStock.name}</h2>
                    <p className="muted">
                      {selectedStock.symbol} · {selectedStock.sector}
                    </p>

                    <div className="detail-price">
                      {money(selectedStock.price)}
                    </div>

                    <span
                      className={
                        selectedStock.change >= 0 ? "positive" : "negative"
                      }
                    >
                      {selectedStock.change > 0 ? "+" : ""}
                      {selectedStock.change.toFixed(2)}% today
                    </span>

                    <button
                      className="primary-button detail-watch"
                      onClick={() => toggleWatchlist(selectedStock.symbol)}
                    >
                      {watchlist.includes(selectedStock.symbol)
                        ? "Remove from watchlist"
                        : "Add to watchlist"}
                    </button>

                    <p className="detail-disclaimer">
                      This is a frontend preview. Live quotes, fundamentals
                      and historical charts will be connected in a later phase.
                    </p>
                  </section>
                </div>
              )}
            </section>
          ) : active === "Portfolio" ? (
            <section className="portfolio-page">
              <div className="explore-heading">
                <div>
                  <p className="eyebrow">YOUR INVESTMENTS</p>
                  <h1>My Portfolio</h1>
                  <p className="muted">
                    Track your holdings and understand your returns.
                  </p>
                </div>

                <span className="demo-pill">
                  <span className="status-dot" /> Demo portfolio
                </span>
              </div>

              <div className="portfolio-stats">
                <article className="stat-card">
                  <div className="stat-top">
                    <span>Current value</span>
                    <Wallet size={18} />
                  </div>
                  <h2>{money(totalValue)}</h2>
                  <div className="stat-foot">Total market value</div>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Invested amount</span>
                    <BriefcaseBusiness size={18} />
                  </div>
                  <h2>{money(totalInvested)}</h2>
                  <div className="stat-foot">Total purchase value</div>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Total profit / loss</span>
                    <TrendingUp size={18} />
                  </div>
                  <h2 className={totalProfit >= 0 ? "positive" : "negative"}>
                    {totalProfit >= 0 ? "+" : "-"}
                    {money(Math.abs(totalProfit))}
                  </h2>
                  <div className="stat-foot">
                    {totalInvested
                      ? `${((totalProfit / totalInvested) * 100).toFixed(2)}% overall return`
                      : "No investments yet"}
                  </div>
                </article>
              </div>

              <div className="portfolio-section-heading">
                <div>
                  <h2>Your holdings</h2>
                  <p className="muted">
                    {portfolioHoldings.length} stocks in your portfolio
                  </p>
                </div>
              </div>

              <div className="portfolio-table-card">
                <div className="portfolio-table-head">
                  <span>STOCK</span>
                  <span>QUANTITY</span>
                  <span>AVG. PRICE</span>
                  <span>CURRENT PRICE</span>
                  <span>INVESTED</span>
                  <span>PROFIT / LOSS</span>
                  <span></span>
                </div>

                {portfolioHoldings.length ? (
                  portfolioHoldings.map((holding) => (
                    <div className="portfolio-row" key={holding.symbol}>
                      <div className="portfolio-stock-name">
                        <strong>{holding.symbol}</strong>
                        <small>{holding.name}</small>
                      </div>

                      <span>{holding.quantity}</span>
                      <span>{money(holding.avgPrice)}</span>
                      <span>{money(holding.currentPrice)}</span>
                      <span>{money(holding.invested)}</span>

                      <div className={holding.profit >= 0 ? "positive" : "negative"}>
                        <strong>
                          {holding.profit >= 0 ? "+" : "-"}
                          {money(Math.abs(holding.profit))}
                        </strong>
                        <small>{holding.returnPercent.toFixed(2)}%</small>
                      </div>

                      <button
                        className="remove-holding-button"
                        onClick={() => removeHolding(holding.symbol)}
                      >
                        Remove
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="empty-stocks">
                    No holdings yet. Add your first stock below.
                  </div>
                )}

                <div className="demo-note">
                  Illustrative portfolio and stock prices for development only.
                  Not live market data.
                </div>
              </div>

              <div className="add-holding-card">
                <div>
                  <h2>Add a holding</h2>
                  <p className="muted">
                    Enter the stock and your purchase details.
                  </p>
                </div>

                <div className="add-holding-form">
                  <label>
                    Stock
                    <select
                      value={newSymbol}
                      onChange={(event) => setNewSymbol(event.target.value)}
                    >
                      {exploreStocks.map((stock) => (
                        <option key={stock.symbol} value={stock.symbol}>
                          {stock.symbol}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Quantity
                    <input
                      type="number"
                      min="1"
                      placeholder="e.g. 10"
                      value={newQuantity}
                      onChange={(event) => setNewQuantity(event.target.value)}
                    />
                  </label>

                  <label>
                    Average buy price (₹)
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="e.g. 1500"
                      value={newAvgPrice}
                      onChange={(event) => setNewAvgPrice(event.target.value)}
                    />
                  </label>

                  <button className="primary-button" onClick={addHolding}>
                    <Plus size={16} /> Add holding
                  </button>
                </div>
              </div>
            </section>
          ) : active === "AI Mentor" ? (
            <section className="mentor-page">
              <div className="explore-heading mentor-heading">
                <div>
                  <p className="eyebrow">YOUR INVESTMENT COMPANION</p>
                  <h1>Meet your AI mentors</h1>
                  <p className="muted">
                    Choose an investing style, explore a stock and understand the reasoning behind the research.
                  </p>
                </div>
                <span className="demo-pill">
                  <span className="status-dot" /> Demo mentor experience
                </span>
              </div>

              <div className="mentor-intro">
                <div className="mentor-intro-icon"><GraduationCap size={23} /></div>
                <div>
                  <strong>Different perspectives. Better questions.</strong>
                  <p>
                    Each mentor evaluates a company through a different investing lens.
                    Their views are educational research prompts, not personalised trade instructions.
                  </p>
                </div>
              </div>

              <div className="mentor-section-title">
                <div>
                  <h2>Choose your mentor</h2>
                  <p className="muted">You can switch mentors whenever you want.</p>
                </div>
              </div>

              <div className="mentor-grid">
                {mentors.map((mentor) => (
                  <button
                    type="button"
                    key={mentor.id}
                    className={`mentor-card ${selectedMentor === mentor.id ? "mentor-selected" : ""}`}
                    onClick={() => {
                      setSelectedMentor(mentor.id);
                      setMentorAnalysis(false);
                    }}
                  >
                    <div className={`mentor-avatar ${mentor.color}`}>
                      {mentor.id === "Conservative" ? <ShieldCheck size={22} /> :
                       mentor.id === "Growth" ? <TrendingUp size={22} /> :
                       mentor.id === "Value" ? <Target size={22} /> :
                       <Zap size={22} />}
                    </div>
                    <span className="mentor-card-check">
                      {selectedMentor === mentor.id ? "SELECTED" : "SELECT"}
                    </span>
                    <h3>{mentor.title}</h3>
                    <span className="mentor-subtitle">{mentor.subtitle}</span>
                    <p>{mentor.description}</p>
                    <div className="mentor-focus-list">
                      {mentor.focus.map((focus) => (
                        <span key={focus}>{focus}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mentor-analysis-card">
                <div className="mentor-analysis-top">
                  <div>
                    <p className="eyebrow">RESEARCH WORKSPACE</p>
                    <h2>Explore a stock with your mentor</h2>
                    <p className="muted">
                      Select a company to see how this mentor would structure its research.
                    </p>
                  </div>
                  <div className="mentor-active-label">
                    <span className="status-dot" />
                    {selectedMentor} mentor selected
                  </div>
                </div>

                <div className="mentor-analysis-controls">
                  <label>
                    Select company
                    <select
                      value={mentorStock}
                      onChange={(event) => {
                        setMentorStock(event.target.value);
                        setMentorAnalysis(false);
                      }}
                    >
                      {exploreStocks.map((stock) => (
                        <option key={stock.symbol} value={stock.symbol}>
                          {stock.symbol} — {stock.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="primary-button mentor-analyze-button"
                    onClick={() => setMentorAnalysis(true)}
                  >
                    <Search size={16} /> Analyse with mentor
                  </button>
                </div>

                {mentorAnalysis && (() => {
                  const stock = exploreStocks.find((item) => item.symbol === mentorStock);
                  const mentor = mentors.find((item) => item.id === selectedMentor);
                  const notes = mentorNotes[selectedMentor];

                  return (
                    <div className="mentor-result">
                      <div className="mentor-result-heading">
                        <div>
                          <p className="eyebrow">DEMO RESEARCH NOTE</p>
                          <h3>{stock.name} <span>({stock.symbol})</span></h3>
                          <p className="muted">{stock.sector} · Illustrative quote: {money(stock.price)}</p>
                        </div>
                        <span className="mentor-stance">{notes.stance}</span>
                      </div>

                      <h4>{notes.headline}</h4>
                      <div className="mentor-reasoning">
                        {notes.points.map((point, index) => (
                          <div className="mentor-reason-row" key={point}>
                            <span>{index + 1}</span>
                            <p>{point}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mentor-risk">
                        <strong><ShieldCheck size={16} /> Risk to consider</strong>
                        <p>{notes.risk}</p>
                      </div>

                      <p className="mentor-result-foot">
                        This is a fixed frontend demonstration for the {mentor.title} persona.
                        It does not analyse live company fundamentals, news or financial statements.
                        No buy/sell recommendation is being generated.
                      </p>
                    </div>
                  );
                })()}
              </div>

              <div className="mentor-disclaimer">
                <strong>Important:</strong> InvestMAP mentors are designed to support learning and research.
                They do not guarantee returns or replace independent judgement. Live data and a real AI
                analysis service will be connected in a later development phase.
              </div>
            </section>
          ) : active === "Overview" ? (
            <>
              <section className="welcome">
                <div>
                  <p className="eyebrow">WEDNESDAY, DECEMBER 16</p>
                  <h1>Good evening.</h1>
                  <p className="muted">
                    Here's what's happening with your investments.
                  </p>
                </div>

                <span className="market-status">
                  <span className="status-dot" />
                  Market overview
                </span>
              </section>

              <section className="market-strip">
                <div className="market-item">
                  <span>NIFTY 50</span>
                  <strong>26,142.10</strong>
                  <small className="positive">+0.64%</small>
                </div>

                <div className="market-item">
                  <span>SENSEX</span>
                  <strong>85,312.45</strong>
                  <small className="positive">+0.52%</small>
                </div>

                <div className="market-item">
                  <span>BANK NIFTY</span>
                  <strong>59,842.30</strong>
                  <small className="negative">-0.18%</small>
                </div>

                <div className="market-note">
                  Illustrative demo data
                </div>
              </section>

              <section className="section-heading">
                <div>
                  <h2>Portfolio overview</h2>
                  <p className="muted">
                    A snapshot of your investments
                  </p>
                </div>

                <button
                  className="text-button"
                  onClick={() => changePage("Portfolio")}
                >
                  View portfolio <ArrowUpRight size={15} />
                </button>
              </section>

              <section className="stats-grid">
                <article className="stat-card">
                  <div className="stat-top">
                    <span>Total portfolio value</span>
                    <Wallet size={18} />
                  </div>
                  <h2>₹1,24,850.00</h2>
                  <div className="stat-foot">
                    <span className="positive">
                      <ArrowUpRight size={14} /> 3.42%
                    </span>
                    <span>Overall return</span>
                  </div>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Invested amount</span>
                    <BriefcaseBusiness size={18} />
                  </div>
                  <h2>₹1,20,720.00</h2>
                  <div className="stat-foot">
                    <span>Across 8 holdings</span>
                  </div>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>Total returns</span>
                    <TrendingUp size={18} />
                  </div>
                  <h2 className="positive">+₹4,130.00</h2>
                  <div className="stat-foot">
                    <span>Unrealised gains</span>
                  </div>
                </article>
              </section>

              <section className="performance-section">
                <div className="performance-header">
                  <div>
                    <h2>Portfolio performance</h2>
                    <p className="muted">
                      Track how your portfolio has performed
                    </p>
                  </div>

                  <div className="chart-periods">
                    {ranges.map((range) => (
                      <button
                        key={range}
                        className={
                          selectedRange === range ? "period-active" : ""
                        }
                        onClick={() => setSelectedRange(range)}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="performance-summary">
                  <div>
                    <span className="chart-value-label">
                      Portfolio value
                    </span>
                    <h2>₹1,24,850.00</h2>
                    <span className="positive chart-return">
                      <ArrowUpRight size={15} />
                      +₹4,130.00 (3.42%)
                    </span>
                  </div>

                  <span className="demo-chart-label">
                    Sample portfolio history
                  </span>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={currentData}
                      margin={{
                        top: 15,
                        right: 12,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <defs>
                        <linearGradient
                          id="portfolioGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#16845b"
                            stopOpacity={0.20}
                          />
                          <stop
                            offset="95%"
                            stopColor="#16845b"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        stroke="var(--chart-grid)"
                        vertical={false}
                        strokeDasharray="3 4"
                      />

                      <XAxis
                        dataKey="label"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "var(--chart-muted)",
                          fontSize: 10,
                        }}
                        tickMargin={12}
                        minTickGap={25}
                      />

                      <YAxis
                        domain={["dataMin - 1500", "dataMax + 1500"]}
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "var(--chart-muted)",
                          fontSize: 10,
                        }}
                        tickFormatter={(value) =>
                          `₹${Math.round(value / 1000)}k`
                        }
                        width={52}
                      />

                      <Tooltip
                        content={<CustomTooltip />}
                        cursor={{
                          stroke: "var(--chart-cursor)",
                          strokeDasharray: "4 4",
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#16845b"
                        strokeWidth={2.3}
                        fill="url(#portfolioGradient)"
                        activeDot={{
                          r: 5,
                          stroke: "#16845b",
                          strokeWidth: 2,
                          fill: "var(--surface)",
                        }}
                        dot={false}
                        isAnimationActive={true}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="section-heading watch-heading">
                <div>
                  <h2>Market watch</h2>
                  <p className="muted">
                    Stocks worth keeping an eye on
                  </p>
                </div>

                <button
                  className="text-button"
                  onClick={() => changePage("Watchlist")}
                >
                  View watchlist <ArrowUpRight size={15} />
                </button>
              </section>

              <section className="table-card">
                <div className="table-head">
                  <span>STOCK</span>
                  <span>PRICE</span>
                  <span>CHANGE</span>
                  <span></span>
                </div>

                {stocks.map((stock) => (
                  <div className="stock-row" key={stock.symbol}>
                    <div className="stock-name">
                      <div className="stock-symbol">
                        {stock.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <strong>{stock.symbol}</strong>
                        <small>{stock.name}</small>
                      </div>
                    </div>

                    <strong>₹{stock.price}</strong>

                    <span className={stock.up ? "positive" : "negative"}>
                      {stock.up ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ArrowDownRight size={14} />
                      )}
                      {stock.change}
                    </span>

                    <button
                      className="eye-button"
                      aria-label={`View ${stock.symbol}`}
                    >
                      <Eye size={17} />
                    </button>
                  </div>
                ))}

                <div className="demo-note">
                  Sample figures for interface demonstration only.
                  Not live market prices.
                </div>
              </section>
            </>
          ) : (
            <section className="coming-soon">
              <div className="coming-icon">
                <Compass size={25} />
              </div>

              <p className="eyebrow">INVESTMAP WORKSPACE</p>
              <h1>{active}</h1>
              <p className="muted">
                This section is part of our development roadmap.
              </p>

              <button
                className="primary-button"
                onClick={() => changePage("Overview")}
              >
                Back to overview
              </button>
            </section>
          )}

          <footer>
            InvestMAP <span>·</span> Research better. Invest smarter.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;