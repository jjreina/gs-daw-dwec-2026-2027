import { fetchCarMakes } from "./services/carsApi.js";
import { containerRadioGroup } from "./components/header.js";

const containerCars = document.querySelector(".cards-grid");
const containerHeader = document.querySelector(".radio-group");

try {
  const makes = await fetchCarMakes();
  containerRadioGroup(makes.slice(0, 5), containerHeader, containerCars);
} catch (error) {
  console.error(error);
}
