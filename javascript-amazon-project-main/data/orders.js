export const orders = JSON.parse(localStorage.getItem("orders")) || []; //In case there's nothing stored in localStorage, it creates an empty array.

export function addOrder(order) {
  orders.unshift(order); // It will add the order to the front of the array instead the back (with push)
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("orders", JSON.stringify(orders));
}
