import { fetchCarDataByMake } from "../services/carsApi.js";
import { carCard } from "../components/carCard.js";

const createLabel = (className) => {
  const label = document.createElement("label");
  label.classList.add(className);
  return label;
};

const createInput = (name) => {
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "make"; // Así el navegador es capaz de controlas la selección/deselección de manera automática
  input.value = name.toLowerCase();
  return input;
};

const createSpan = (text) => {
  const span = document.createElement("span");
  span.textContent = text;
  return span;
};

const handleMakeChange = async (event, containerCars) => {
  try {
    containerCars.textContent = "";
    const cars = await fetchCarDataByMake(event.target.value);
    cars.forEach((car) => {
      containerCars.append(carCard(car));
    });
  } catch (error) {
    console.error(error);
  }
};

export const containerRadioGroup = (makes, containerHeader, containerCars) => {
  makes.forEach((make) => {
    const label = createLabel("radio-label");
    const input = createInput(make);
    input.addEventListener("change", async (event) => {
      handleMakeChange(event, containerCars);
    });
    const span = createSpan(make);
    label.append(input, span);
    containerHeader.append(label);
  });
  return containerHeader;
};
