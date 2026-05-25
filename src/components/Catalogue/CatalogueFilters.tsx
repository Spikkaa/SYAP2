import "./CatalogueFilters.css";

interface Props {
  search: string;
  setSearch: (v: string) => void;

  sort: string;
  setSort: (v: string) => void;

  price: number;
  setPrice: (v: number) => void;

  priceRange: [number, number] | null;
  setPriceRange: (v: [number, number] | null) => void;

  setIsSidebarOpen: (v: boolean) => void;
}

const CatalogueFilters = ({
  search,
  setSearch,
  sort,
  setSort,
  price,
  setPrice,
  priceRange,
  setPriceRange,
  setIsSidebarOpen,
}: Props) => {
  return (
    <div className="filters">

      <div className="filters__top">

        {/* SEARCH */}
        <div className="filters__search-block">
          <input
            type="text"
            className="filters__search-input"
            placeholder="Search artworks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="filters__search-btn"
            onClick={() => setIsSidebarOpen(true)}
          >
            Filters
          </button>
        </div>

        {/* SORT */}
        <select
          className="filters__search-input"
          style={{ width: "200px" }}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Default</option>
          <option value="az">A–Z</option>
          <option value="za">Z–A</option>
          <option value="priceAsc">Price ↑</option>
          <option value="priceDesc">Price ↓</option>
        </select>

        {/* PRICE */}
        <div className="filters__search-block">
          <span style={{ fontSize: "22px" }}>Max price: {price}</span>

          <input
            type="range"
            min={priceRange ? priceRange[0] : 0}
            max={priceRange ? priceRange[1] : 20000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

      </div>
    </div>
  );
};

export default CatalogueFilters;
