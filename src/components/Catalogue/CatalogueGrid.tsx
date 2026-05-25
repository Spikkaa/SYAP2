import { useState } from "react";
import ArtCard from "./ArtCard";
import "./CatalogueGrid.css";

interface Props {
  search: string;
  sort: string;
  price: number;
  priceRange: [number, number] | null;

  filters: {
    style: string;
    orientation: string;
    year: string;
    palette: string;
    author: string;
  };
}

const data = [
  { id: 1, img: "/img/Grid 2.png", title: "Parallel Silence", author: "Robert Paul", price: 10800, style: "Abstract", orientation: "Horizontal", year: 2021, palette: "Cold" },
  { id: 2, img: "/img/grid 1.png", title: "Beyond the visible", author: "Mia Kuro", price: 1923, style: "Modern", orientation: "Vertical", year: 2022, palette: "Warm" },
  { id: 3, img: "/img/Cat1.png", title: "Night Geometry", author: "Liam Voss", price: 1030, style: "Minimalism", orientation: "Square", year: 2020, palette: "Dark" },
  { id: 4, img: "/img/Grid 8.png", title: "Synthetic Bloom", author: "Elara Wynn", price: 2120, style: "Surrealism", orientation: "Horizontal", year: 2023, palette: "Vivid" },
  { id: 5, img: "/img/Grid 3.png", title: "Echoes of Light", author: "Sora Hale", price: 150, style: "Expressionism", orientation: "Vertical", year: 2024, palette: "Pastel" },

  { id: 6, img: "/img/Grid 7.png", title: "Urban Mirage", author: "Robert Paul", price: 800, style: "Modern", orientation: "Horizontal", year: 2021, palette: "Neutral" },
  { id: 7, img: "/img/Grid 5.png", title: "Golden Static", author: "Mia Kuro", price: 590, style: "Minimalism", orientation: "Square", year: 2025, palette: "Warm" },
  { id: 8, img: "/img/Grid 4.png", title: "Blue Pulse", author: "Liam Voss", price: 170, style: "Abstract", orientation: "Vertical", year: 2020, palette: "Cold" },
  { id: 9, img: "/img/grid 1.png", title: "Glass Garden", author: "Elara Wynn", price: 1320, style: "Surrealism", orientation: "Horizontal", year: 2022, palette: "Light" },
  { id: 10, img: "/img/Grid 2.png", title: "Crimson Echo", author: "Sora Hale", price: 1540, style: "Expressionism", orientation: "Vertical", year: 2023, palette: "Vivid" },

  { id: 11, img: "/img/Grid 6.png", title: "Fragments of Time", author: "Robert Paul", price: 5000, style: "Modern", orientation: "Horizontal", year: 2024, palette: "Dark" },
  { id: 12, img: "/img/Grid 4.png", title: "Neon Dreams", author: "Mia Kuro", price: 1440, style: "Minimalism", orientation: "Square", year: 2021, palette: "Neutral" },
  { id: 13, img: "/img/Grid 8.png", title: "Silent Horizon", author: "Liam Voss", price: 1670, style: "Abstract", orientation: "Vertical", year: 2025, palette: "Pastel" },
  { id: 14, img: "/img/Grid 7.png", title: "Todays day", author: "Elara Wynn", price: 1780, style: "Surrealism", orientation: "Horizontal", year: 2020, palette: "Warm" },
  { id: 15, img: "/img/Grid 5.png", title: "Night", author: "Sora Hale", price: 100, style: "Expressionism", orientation: "Square", year: 2022, palette: "Cold" },

  { id: 16, img: "/img/art1.png", title: "Broken Symmetry", author: "Mia Kuro", price: 2100, style: "Abstract", orientation: "Vertical", year: 2023, palette: "Vivid" },
  { id: 17, img: "/img/art2.png", title: "Cold Reflection", author: "Liam Voss", price: 980, style: "Minimalism", orientation: "Horizontal", year: 2021, palette: "Cold" },
  { id: 18, img: "/img/art3.png", title: "Hidden Pattern", author: "Elara Wynn", price: 3200, style: "Surrealism", orientation: "Square", year: 2024, palette: "Dark" },
  { id: 19, img: "/img/art4.png", title: "Dust of Silence", author: "Sora Hale", price: 450, style: "Expressionism", orientation: "Vertical", year: 2020, palette: "Neutral" },
  { id: 20, img: "/img/art5.png", title: "Inner Pulse", author: "Robert Paul", price: 2700, style: "Modern", orientation: "Horizontal", year: 2025, palette: "Warm" },
  { id: 21, img: "/img/art6.png", title: "Soft Collapse", author: "Mia Kuro", price: 1600, style: "Minimalism", orientation: "Square", year: 2022, palette: "Pastel" },
];

const ITEMS_PER_PAGE = 16;

const CatalogueGrid = ({ search, sort, price, priceRange, filters }: Props) => {
  const [page, setPage] = useState(1);

  let items = [...data];

  // поиск
  if (search.trim()) {
    items = items.filter((i) =>
      i.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // цена
  items = items.filter((i) => i.price <= price);

  if (priceRange) {
    const [min, max] = priceRange;
    items = items.filter((i) => i.price >= min && i.price <= max);
  }

  // фильтры
  if (filters.style) items = items.filter((i) => i.style === filters.style);
  if (filters.orientation) items = items.filter((i) => i.orientation === filters.orientation);
  if (filters.year) items = items.filter((i) => i.year === Number(filters.year));
  if (filters.palette) items = items.filter((i) => i.palette === filters.palette);
  if (filters.author) items = items.filter((i) => i.author === filters.author);

  // сортировка
  if (sort === "az") items.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za") items.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === "priceAsc") items.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") items.sort((a, b) => b.price - a.price);

  // пагинация
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = items.slice(start, start + ITEMS_PER_PAGE);

  return (
    <section className="catalogue-cards">
      <div className="catalogue-cards__grid">
        {visible.map((item) => (
          <ArtCard
            key={item.id}
            id={item.id}
            img={item.img}
            title={item.title}
            author={item.author}
            price={item.price}
          />
        ))}
      </div>

      <div className="pagination">
        <button
          className="pagination__arrow"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          ←
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const num = i + 1;
          return (
            <span
              key={num}
              className={`pagination__num ${page === num ? "active" : ""}`}
              onClick={() => setPage(num)}
            >
              {num}
            </span>
          );
        })}

        <button
          className="pagination__arrow"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          →
        </button>
      </div>
    </section>
  );
};

export default CatalogueGrid;
