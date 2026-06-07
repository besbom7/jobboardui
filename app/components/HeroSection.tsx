"use client";

import { useEffect, useRef} from "react";

interface HeroSectionProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export default function HeroSection({
  searchValue,
  onSearchChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onSearchSubmitRef = useRef(onSearchSubmit);

  useEffect(() => {
    onSearchSubmitRef.current = onSearchSubmit;
  });

  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      onSearchSubmitRef.current();
    }, 500);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [searchValue]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearchSubmit();
    }
  };

  return (
    <section className="hero-section text-center text-white py-3 py-sm-5">
      <div className="container">
        <h1 className="d-none d-sm-block fw-bold fs-3 mb-3">Find Your Next Opportunity</h1>
        <p className="d-none d-sm-block mb-4 fs-5 ">Browse open positions across all departments</p>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-7">
            <div className="input-group">
              <input
                type="text"
                className="form-control mobile-large custom-from-input"
                placeholder="Search jobs by title..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                className="btn btn-custom-search fw-semibold d-none d-sm-block"
                type="button"
                onClick={onSearchSubmit}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
