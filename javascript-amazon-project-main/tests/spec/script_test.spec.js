function sumar(a, b) {
  return a + b;
}

// describe("A suite is just a function", () => {
//   it("and so is a spec", () => {
//     expect(true).toBe(false);
//   });
// });

describe("A suite is just a function", () => {
  it("test sumar", () => {
    expect(sumar(3, 4)).toBe(7);
  });
});
