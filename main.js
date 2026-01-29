let users = [
  { id: 1, name: "Вася" },
  { id: 2, name: "Петя" },
  { id: 3, name: "Маша" }
];

let result = users.reduce((acc, user) => {
  if (user.id % 2 !== 0) {
    acc.push({
      ...user,
      age: user.name === "Маша" ? 22 : 18
    });
  }
  return acc;
}, []);

console.log(result);
