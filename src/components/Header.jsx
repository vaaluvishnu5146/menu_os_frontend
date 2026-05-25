export default function Header({ title = "", table = 1 }) {
  return (
    <header className="header-home">
      <div className="brand-section">
        <div className="brand-name">{title || "Dummy"}</div>
        <div className="table-badge">Table 0{table}</div>
      </div>
      <div className="search-container">
        <svg
          className="search-icon"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          ></path>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search delicious food, coffee..."
        />
      </div>
      <div className="categories-nav">
        <div className="category-tab active">All</div>
        <div className="category-tab">Specialties</div>
        <div className="category-tab">Main Course</div>
        <div className="category-tab">Beverages</div>
        <div className="category-tab">Desserts</div>
      </div>
    </header>
  );
}
