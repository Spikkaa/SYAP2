import "./FilterSidebar.css";

interface Props {
  open: boolean;
  onClose: () => void;
  filters: any;
  setFilters: (v: any) => void;
  onReset: () => void;
}

const authors = ["Any", "Robert Paul", "Mia Kuro", "Liam Voss", "Elara Wynn", "Sora Hale"];
const styles = ["Any", "Abstract", "Minimalism", "Expressionism", "Surrealism", "Modern"];
const orientations = ["Any", "Vertical", "Horizontal", "Square"];
const palettes = ["Any", "Warm", "Cold", "Neutral", "Monochrome", "Pastel", "Vivid", "Dark", "Light"];
const years = ["Any", "2020", "2021", "2022", "2023", "2024", "2025"];

const FilterSidebar = ({ open, onClose, filters, setFilters, onReset }: Props) => {
  const update = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value === "Any" ? "" : value });
  };

  return (
    <div className={`sidebar ${open ? "open" : ""}`}>
      <h2 className="sidebar__title">Filters</h2>

      <div className="sidebar__block">
        <label>Author</label>
        <select
          value={filters.author || "Any"}
          onChange={(e) => update("author", e.target.value)}
        >
          {authors.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>

      <div className="sidebar__block">
        <label>Style</label>
        <select
          value={filters.style || "Any"}
          onChange={(e) => update("style", e.target.value)}
        >
          {styles.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="sidebar__block">
        <label>Orientation</label>
        <select
          value={filters.orientation || "Any"}
          onChange={(e) => update("orientation", e.target.value)}
        >
          {orientations.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="sidebar__block">
        <label>Palette</label>
        <select
          value={filters.palette || "Any"}
          onChange={(e) => update("palette", e.target.value)}
        >
          {palettes.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="sidebar__block">
        <label>Year</label>
        <select
          value={filters.year || "Any"}
          onChange={(e) => update("year", e.target.value)}
        >
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>

      <div className="sidebar__buttons">
        <button className="sidebar__reset" onClick={onReset}>Reset</button>
        <button className="sidebar__close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default FilterSidebar;
