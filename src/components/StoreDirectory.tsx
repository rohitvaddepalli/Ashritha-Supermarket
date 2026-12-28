'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, MapPin, RotateCcw, Search } from 'lucide-react';
import type { StoreEntry } from '@/data/site';
import {
  ALL_AREAS_VALUE,
  filterStores,
  formatResultCount,
  getStoreAreas,
} from '@/lib/stores';

interface StoreDirectoryProps {
  stores: readonly StoreEntry[];
}

export function StoreDirectory({ stores }: StoreDirectoryProps) {
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState(ALL_AREAS_VALUE);

  const areas = useMemo(() => getStoreAreas(stores), [stores]);
  const filtered = useMemo(
    () => filterStores(stores, query, selectedArea),
    [stores, query, selectedArea],
  );

  const hasActiveFilters = query.trim().length > 0 || selectedArea !== ALL_AREAS_VALUE;

  const handleReset = () => {
    setQuery('');
    setSelectedArea(ALL_AREAS_VALUE);
  };

  return (
    <div className="space-y-8">
      {/* Search & filter controls */}
      <div className="surface-card rounded-[1.75rem] p-5 sm:p-7">
        <div className="grid gap-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label
              htmlFor="store-search"
              className="block text-sm font-bold text-[#192E25]"
            >
              Search by store name or area
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#44584F]"
                aria-hidden="true"
              />
              <input
                id="store-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Demo Market A or Lakeside"
                className="min-h-[48px] w-full rounded-2xl border border-[#E7DDC4] bg-[#FFFAEF] pl-12 pr-4 text-base text-[#192E25] placeholder:text-[#44584F]/70 transition-colors duration-200 focus:border-[#14583F]"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="store-area"
              className="block text-sm font-bold text-[#192E25]"
            >
              Filter by area
            </label>
            <div className="relative mt-2">
              <select
                id="store-area"
                value={selectedArea}
                onChange={(event) => setSelectedArea(event.target.value)}
                className="min-h-[48px] w-full cursor-pointer appearance-none rounded-2xl border border-[#E7DDC4] bg-[#FFFAEF] pl-4 pr-10 text-base font-medium text-[#192E25] transition-colors duration-200 focus:border-[#14583F]"
              >
                <option value={ALL_AREAS_VALUE}>All sample areas</option>
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#44584F]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E7DDC4] bg-[#F7F0DF] px-4 text-sm font-bold text-[#192E25] transition-colors duration-200 hover:bg-[#EAF2EE] hover:text-[#14583F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7DDC4] pt-4">
          <p
            role="status"
            aria-live="polite"
            className="text-sm font-semibold text-[#14583F]"
          >
            {formatResultCount(filtered.length, stores.length)}
          </p>
          <p className="text-xs font-medium text-[#44584F]">
            Fictional entries shown for layout preview only.
          </p>
        </div>
      </div>

      {/* Results or helpful empty state */}
      {filtered.length === 0 ? (
        <div
          role="region"
          aria-label="No matching stores"
          className="surface-card rounded-[2rem] px-6 py-14 text-center sm:px-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F9EAE7] text-[#B63824]">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-[#192E25]">
            No matching sample stores found
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#44584F]">
            We could not find a sample entry matching your current search or area filter.
            Try clearing your filters to view Demo Market A and Demo Market B.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Show all sample stores
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((store) => (
            <article
              key={store.id}
              className="surface-card surface-card-interactive flex h-full flex-col rounded-[2rem] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FFBF38]/60 bg-[#FFF2CC] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#192E25]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#B63824]"
                    aria-hidden="true"
                  />
                  {store.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14583F]">
                  <MapPin className="h-4 w-4 text-[#B63824]" aria-hidden="true" />
                  {store.area}
                </span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#192E25]">
                {store.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#44584F]">
                {store.areaLabel}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#44584F]">
                {store.summary}
              </p>

              {/* Verification status grid — honest placeholders */}
              <dl className="mt-6 grid gap-3 rounded-2xl border border-[#E7DDC4] bg-[#FFFAEF] p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                    Address
                  </dt>
                  <dd className="mt-1 text-sm text-[#44584F]">
                    {store.verificationNotes.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                    Opening hours
                  </dt>
                  <dd className="mt-1 text-sm text-[#44584F]">
                    {store.verificationNotes.hours}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                    In-store facilities
                  </dt>
                  <dd className="mt-1 text-sm text-[#44584F]">
                    {store.verificationNotes.facilities}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                    Directions &amp; contact
                  </dt>
                  <dd className="mt-1 text-sm text-[#44584F]">
                    {store.verificationNotes.directions}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#44584F]">
                  Core departments represented
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {store.departmentFocus.map((dept) => (
                    <li
                      key={dept}
                      className="rounded-full border border-[#14583F]/15 bg-[#EAF2EE] px-3 py-1 text-xs font-semibold text-[#14583F]"
                    >
                      {dept}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#E7DDC4] pt-6">
                <span className="text-xs font-medium text-[#44584F]">
                  Informational directory entry only
                </span>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#14583F] px-5 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
                >
                  Store assistance
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
