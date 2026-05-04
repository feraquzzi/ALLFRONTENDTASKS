const users = [
  {
    id: 1,
    name: "John",
    age: 17,
  },

  {
    id: 2,
    name: "Jane",
    age: 22,
  },

  {
    id: 3,
    name: "Kate",
    age: 19,
  },
];

const newUsers = users.filter((user) => user.age > 18);

console.log(newUsers);

const checkAdult = users.every((u) => u.age >= 18);
console.log(checkAdult);

const specialUser = users.find((user) => user.id === 2);
console.log(specialUser);

const allUsers = users.map((user) => user.name);
console.log(allUsers);
