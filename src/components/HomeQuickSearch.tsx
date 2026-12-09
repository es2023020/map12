import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";

// One shelf, three fields, one button: the search is a single card that straddles the
// hero's bottom edge, not four boxes in a row.
export function HomeQuickSearch() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/projects",
      search: {
        destination: destination || "",
        dev: "",
        q: query || type || "",
      },
    });
  };

  const field = "flex-1 px-5 py-3.5 text-left";
  const label = "block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground";

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full flex-col gap-1 rounded-xl border border-border bg-card p-1.5 shadow-[0_18px_40px_-24px_rgba(15,35,50,0.45)] sm:flex-row sm:items-stretch sm:gap-0"
    >
      <div className={`${field} sm:border-r sm:border-border`}>
        <label htmlFor="home-search-project" className={label}>
          Search project
        </label>
        <input
          id="home-search-project"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Marassi, Soul, SODIC"
          className="mt-1 w-full bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
      </div>

      <div className={`${field} sm:border-r sm:border-border`}>
        <label htmlFor="home-search-destination" className={label}>
          Destination
        </label>
        <select
          id="home-search-destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-foreground focus:outline-none"
        >
          <option value="">All destinations</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className={field}>
        <label htmlFor="home-search-layout" className={label}>
          Layout
        </label>
        <select
          id="home-search-layout"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-foreground focus:outline-none"
        >
          <option value="">All layouts</option>
          <option value="Apartment">Apartment</option>
          <option value="Chalet">Chalet</option>
          <option value="Townhouse">Townhouse</option>
          <option value="Twin House">Twin House</option>
          <option value="Standalone Villa">Standalone Villa</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Duplex">Duplex</option>
        </select>
      </div>

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-teal px-4 text-sm font-semibold text-primary transition-colors hover:bg-teal/90 sm:h-auto sm:w-14 sm:shrink-0 sm:px-0"
      >
        <span className="sm:hidden">Search</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
