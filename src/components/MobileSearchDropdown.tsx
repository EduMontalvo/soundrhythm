import { useEffect, useState } from "react";
import { useRadioStore } from "../stores/useRadioStore";
import { normalizeString } from "../utils/normalizeString";
import type { Radio } from "../schema/RadiosSchema";

/**
 * Mobile‑only search dropdown. Works like the desktop SearchBar but presents the
 * results as a <select> element so the user can tap and choose a station without
 * scrolling through a long list at the bottom of the page.
 */
const MobileSearchDropdown = () => {
  const radiosBackup = useRadioStore((state) => state.radiosBackUp);
  const setRadioPlay = useRadioStore((state) => state.setRadioPlay);

  const [textSearch, setTextSearch] = useState("");
  const [options, setOptions] = useState<Radio[]>(radiosBackup);

  // Debounced filter (same logic as SearchBar)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (textSearch.trim() === "") {
        setOptions(radiosBackup);
        return;
      }
      const normalized = normalizeString(textSearch);
      const filtered = radiosBackup.filter((radio) =>
        normalizeString(radio.name).includes(normalized)
      );
      setOptions(filtered);
    }, 150);
    return () => clearTimeout(timer);
  }, [textSearch, radiosBackup]);

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const uuid = e.target.value;
    const chosen = radiosBackup.find((r) => r.stationuuid === uuid);
    if (chosen) setRadioPlay(chosen);
  };

  return (
    <div className="px-4 py-2 md:hidden">
      <input
        type="text"
        placeholder="Buscar emisora…"
        className="w-full p-2 mb-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
        value={textSearch}
        onChange={(e) => setTextSearch(e.target.value)}
      />
      <select
        className="w-full p-2 border rounded-md"
        onChange={handleSelect}
        value=""
      >
        <option value="" disabled>
          Selecciona una emisora
        </option>
        {options.map((radio) => (
          <option key={radio.stationuuid} value={radio.stationuuid}>
            {radio.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default MobileSearchDropdown;
