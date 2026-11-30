import { useEffect, useState } from "react";
import { normalizeString } from "../utils/normalizeString";
import { TfiSearch } from "react-icons/tfi";
import { useRadioStore } from "../stores/useRadioStore";

const SearchBar = () => {
  const [textSearch, setTextSearch] = useState('');
  const radiosBackup = useRadioStore((state) => state.radiosBackUp);
  const setRadios = useRadioStore((state) => state.setRadios);
  const filteredRadios = useRadioStore((state) => state.radios);
  const setRadioPlay = useRadioStore((state) => state.setRadioPlay);

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTextSearch(e.target.value);
  };

  // Search debounce
  useEffect(() => {
    const debounce = setTimeout(() => {
      if (textSearch.trim() === '') {
        setRadios(radiosBackup);
        return;
      }
      const normalized = normalizeString(textSearch);
      const matches = radiosBackup.filter((r) =>
        normalizeString(r.name).includes(normalized)
      );
      setRadios(matches);
    }, 100);
    return () => clearTimeout(debounce);
  }, [textSearch, radiosBackup, setRadios]);

  const handleCleanButton = () => {
    setTextSearch('');
    setRadios(radiosBackup);
  };

  // Close dropdown when clicking outside (mobile only)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#search-bar-container')) {
        const input = document.getElementById('search-input') as HTMLInputElement | null;
        input?.blur();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div id="search-bar-container" className="px-4 pb-3 relative">
      <div className="relative max-w-4xl mx-auto">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm">
          <TfiSearch />
        </span>
        <input
          id="search-input"
          onChange={handleChangeInput}
          value={textSearch}
          className="w-full pl-11 pr-11 py-3 bg-slate-100/90 dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800/90 border border-transparent dark:border-neutral-800 focus:border-emerald-500/30 dark:focus:border-emerald-500/40 rounded-2xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white dark:focus:bg-neutral-900 text-slate-800 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500"
          placeholder="Search radio stations or artists"
          type="text"
        />
        {textSearch && (
          <button
            type="button"
            onClick={handleCleanButton}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200/80 dark:bg-neutral-800 hover:bg-slate-300 dark:hover:bg-neutral-700 text-slate-500 dark:text-neutral-400 hover:text-slate-800 dark:hover:text-neutral-100 flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90"
            title="Limpiar búsqueda"
            aria-label="Limpiar búsqueda"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
        {/* Mobile dropdown – visible only on small screens */}
        <ul className="absolute z-10 w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-b-xl mt-1 max-h-60 overflow-y-auto md:hidden">
          {textSearch && filteredRadios.map((radio) => (
            <li
              key={radio.stationuuid}
              className="px-4 py-2 hover:bg-emerald-100 dark:hover:bg-emerald-900 cursor-pointer"
              onClick={() => {
                setRadioPlay(radio);
                setTextSearch('');
              }}
            >
              {radio.name}
            </li>
          ))}
        </ul>
        {/* Desktop placeholder – hidden on mobile */}
        <ul className="hidden md:block" />
      </div>
    </div>
  );
};

export default SearchBar;
