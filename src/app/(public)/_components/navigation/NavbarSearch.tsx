"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { Search, Pill, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Medicine } from "@/types";
import { Input } from "@/components/ui/input";

interface NavbarSearchProps {
  medicines: Medicine[];
}

export const NavbarSearch = ({ medicines = [] }: NavbarSearchProps) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Instant desktop client-side filter
  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    return medicines
      .filter((med) => {
        const target =
          `${med.name} ${med.genericName} ${med.manufacturerName} ${med.indications}`.toLowerCase();
        return target.includes(query.toLowerCase());
      })
      .slice(0, 6); // Keep it compact for desktop dropdown layout
  }, [query, medicines]);

  // Click outside listener to dismiss search dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSelect = (slug: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/medicine/${slug}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-xl">
      <form onSubmit={handleFormSubmit} className="relative flex items-center">
        <Input
          type="search"
          aria-label="Search medicines"
          placeholder="Search medicines, generics, manufacturers..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="h-11 w-full rounded-full border-border-default bg-surface-card pl-11 pr-10 text-sm shadow-xs focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-brand-600/20"
        />
        <Search className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground" />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {isOpen && query.trim().length > 0 && (
        <div className="absolute inset-x-0 top-full z-100 mt-2 max-h-95 overflow-y-auto rounded-2xl border border-border-default bg-card p-2 shadow-xl animate-in fade-in-50 slide-in-from-top-1 duration-150">
          {filteredResults.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
              No matching medicines found for <span className="font-medium text-foreground">&quot;{query}&quot;</span>.
            </div>
          ) : (
            <>
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Suggested Products
              </div>
              <div className="space-y-0.5">
                {filteredResults.map((medicine) => (
                  <button
                    key={medicine.id}
                    onClick={() => handleSelect(medicine.slug)}
                    className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-brand-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="shrink-0 rounded-lg bg-brand-50 p-2 ring-1 ring-brand-100">
                        <Pill className="h-4 w-4 text-brand-700" />
                      </div>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-semibold text-foreground transition-colors group-hover:text-brand-700">
                          {medicine.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {medicine.genericName}{medicine.strength ? ` · ${medicine.strength}` : ""}
                        </span>
                      </div>
                    </div>
                    <span className="ml-3 hidden shrink-0 rounded-md bg-muted px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:inline">
                      {medicine.manufacturerName}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-2 border-t border-border-default px-1 pt-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    router.push(`/shop?search=${encodeURIComponent(query)}`);
                  }}
                  className="w-full rounded-xl bg-brand-50 py-2.5 text-center text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100"
                >
                  See all results for &quot;{query}&quot;
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
