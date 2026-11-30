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

export const containerRadioGroup = (makes, containerCars) => {
  const containerHeader = document.querySelector(".radio-group");
  makes.forEach((make) => {
    const label = createLabel("radio-label");
    const input = createInput(make);
    input.addEventListener("change", async (event) => {
      containerCars.textContent = "";
      const cars = await fetchCarDataByMake(event.target.value);
      cars.forEach((car) => {
        containerCars.append(carCard(car));
      });
    });
    const span = createSpan(make);
    label.append(input, span);
    containerHeader.append(label);
  });
  return containerHeader;
};
