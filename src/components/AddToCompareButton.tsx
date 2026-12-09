// Put this project into a comparison slot from the project page itself, so a broker
// does not have to go back to /compare and search for the project again.
import { Link } from "@tanstack/react-router";
import { Check, GitCompareArrows } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";

const MAX_SLOTS = 10;

export function AddToCompareButton({ slug, name }: { slug: string; name: string }) {
  const compareList = useStore((s) => s.compareList);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const inList = compareList.includes(slug);
  const full = compareList.length >= MAX_SLOTS && !inList;

  const handleClick = () => {
    if (full) {
      toast.error(`A comparison holds ${MAX_SLOTS} projects. Remove one to add another.`);
      return;
    }
    toggleCompare(slug);
    if (inList) {
      toast.success(`${name} removed from the comparison`);
    } else {
      toast.success(`${name} added to the comparison`);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={handleClick}
        aria-pressed={inList}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-soft transition-all duration-200 cursor-pointer ${
          inList
            ? "border-accent/60 bg-accent/10 text-accent"
            : "border-border bg-card text-primary hover:border-accent/60 hover:bg-accent/5 hover:text-accent"
        }`}
      >
        {inList ? (
          <Check className="h-4 w-4 text-accent" />
        ) : (
          <GitCompareArrows className="h-4 w-4 text-accent" />
        )}
        {inList ? "In comparison" : "Add to comparison"}
      </button>
      {compareList.length > 0 && (
        <Link
          to="/compare"
          className="text-xs font-bold text-accent hover:underline"
        >
          View comparison ({compareList.length})
        </Link>
      )}
    </div>
  );
}
