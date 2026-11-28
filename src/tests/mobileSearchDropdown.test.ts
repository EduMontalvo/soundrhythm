import { render, screen, fireEvent } from "@testing-library/react";
import MobileSearchDropdown from "../components/MobileSearchDropdown";
import { useRadioStore } from "../stores/useRadioStore";

// Mock the radio store with a small dataset
jest.mock("../stores/useRadioStore", () => {
  const actual = jest.requireActual("../stores/useRadioStore");
  return {
    ...actual,
    useRadioStore: jest.fn().mockImplementation((selector) => {
      const mockState = {
        radiosBackUp: [
          { stationuuid: "1", name: "Oxígeno" },
          { stationuuid: "2", name: "Mágica" },
          { stationuuid: "3", name: "Rock" },
        ],
        setRadioPlay: jest.fn(),
      };
      return selector(mockState);
    }),
  };
});

describe("MobileSearchDropdown", () => {
  test("renders all radios when input empty", () => {
    render(<MobileSearchDropdown />);
    const options = screen.getAllByRole("option");
    // first option is placeholder + 3 radios = 4
    expect(options).toHaveLength(4);
  });

  test("filters correctly without accents", () => {
    render(<MobileSearchDropdown />);
    const input = screen.getByPlaceholderText("Buscar emisora…");
    fireEvent.change(input, { target: { value: "oxigeno" } });
    // debounce 150ms → fast forward using setTimeout
    jest.runAllTimers();
    const options = screen.getAllByRole("option");
    // placeholder + 1 matching radio
    expect(options).toHaveLength(2);
    expect(screen.getByText("Oxígeno")).toBeInTheDocument();
  });
});
