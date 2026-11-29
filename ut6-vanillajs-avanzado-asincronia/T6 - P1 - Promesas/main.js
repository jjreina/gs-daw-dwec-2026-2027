import { parserToPersonClass } from "./utils.js";
import { people } from "./mockPerson.js";

const body = document.querySelector("body");

parserToPersonClass(people)
  .then((result) => {
    console.log(result);
    result.forEach((person) => {
      const p = document.createElement("p");
      p.textContent = `Name: ${person.name}, Age: ${person.age}`;
      body.append(p);
    });
  })
  .catch((error) => {
    console.log(new Error(error));
  })
  .finally(() => {
    console.log("Process finished");
  });
