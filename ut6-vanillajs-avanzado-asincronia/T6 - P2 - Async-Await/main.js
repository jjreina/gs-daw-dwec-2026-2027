import { parserToPersonClass } from "./utils.js";
import { people } from "./mockPerson.js";

const body = document.querySelector("body");

const run = async () => {
  let result = await parserToPersonClass(people);
  console.log(result);
  result.forEach((person) => {
    const p = document.createElement("p");
    p.textContent = `Name: ${person.name}, Age: ${person.age}`;
    body.append(p);
  });
};

run();
