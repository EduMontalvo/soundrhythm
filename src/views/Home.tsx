import TurntablePlayer from "../components/TurntablePlayer";
import ListRadios from "../components/ListRadios";
import Slider from "../components/Slider";
import MobileSearchDropdown from "../components/MobileSearchDropdown";
import { useRadioStore } from "../stores/useRadioStore";

const Home = () => {
  const radioList = useRadioStore((state) => state.radiosBackUp);

  return (
    <div className="flex flex-col">
      <TurntablePlayer />
      <Slider slides={radioList} />
      {/* Mobile‑only search dropdown */}
      <MobileSearchDropdown />
      {/* Desktop / Tablet list – hidden on mobile */}
      <div className="grow hidden md:block">
        <ListRadios />
      </div>
    </div>
  );
};

export default Home;
