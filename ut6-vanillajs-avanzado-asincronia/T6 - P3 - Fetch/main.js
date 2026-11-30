import { fetchCarMakes } from "./services/carsApi.js";
import { containerRadioGroup } from "./components/header.js";

const containerCars = document.querySelector(".cards-grid");

const makes = await fetchCarMakes();
containerRadioGroup(makes.slice(0, 5), containerCars);
