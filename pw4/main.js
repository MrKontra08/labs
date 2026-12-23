"use strict";

// Спільний прототип для об'єктів магазину.
function Entity(name) {
  this.name = name;
}
Entity.prototype.getName = function () {
  return this.name;
};

function Product(name, price, category) {
  Entity.call(this, name);
  if (!Number.isFinite(price) || price < 0) throw new RangeError("Некоректна ціна");
  this.price = price;
  this.category = category;
}
Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;

function Order(name = "Замовлення") {
  Entity.call(this, name);
  this.products = [];
  this.total = 0;
}
Order.prototype = Object.create(Entity.prototype);
Order.prototype.constructor = Order;
Order.prototype.addProduct = function (product) {
  if (!(product instanceof Product)) throw new TypeError("Очікується Product");
  this.products.push(product);
  this.total = Math.round((this.total + product.price) * 100) / 100;
};

function Customer(name) {
  Entity.call(this, name);
  this.orders = [];
}
Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;
Customer.prototype.addOrder = function (order) {
  if (!(order instanceof Order)) throw new TypeError("Очікується Order");
  this.orders.push(order);
};
Customer.prototype.viewOrders = function () {
  return this.orders.map(order => ({
    name: order.getName(),
    products: order.products.map(product => product.getName()),
    total: order.total
  }));
};

function demo() {
  const keyboard = new Product("Клавіатура", 750, "Периферія");
  const mouse = new Product("Миша", 350, "Периферія");
  const first = new Order("Замовлення 1");
  first.addProduct(keyboard);
  first.addProduct(mouse);
  const customer = new Customer("Ярослав");
  customer.addOrder(first);
  return [
    "Покупець: " + customer.getName(),
    "Товари: " + first.products.map(p => p.getName()).join(", "),
    "Загальна сума: " + first.total + " грн",
    "Замовлення: " + JSON.stringify(customer.viewOrders()),
    "Спільний прототип: " + (keyboard instanceof Entity && first instanceof Entity && customer instanceof Entity)
  ];
}

function initPage() {
  const catalog = [
    new Product("Клавіатура", 750, "Периферія"),
    new Product("Миша", 350, "Периферія"),
    new Product("Навушники", 1200, "Аудіо")
  ];
  const customer = new Customer("Ярослав");
  let order = new Order("Замовлення 1");
  const byId = id => document.getElementById(id);
  function render() {
    byId("count").textContent = order.products.length;
    byId("total").textContent = order.total;
    byId("items").replaceChildren(...order.products.map(product => {
      const item = document.createElement("li");
      item.textContent = product.getName() + " — " + product.price + " грн";
      return item;
    }));
    byId("orders").replaceChildren(...customer.viewOrders().map(saved => {
      const item = document.createElement("li");
      item.textContent = saved.name + ": " + saved.products.join(", ") + " — " + saved.total + " грн";
      return item;
    }));
  }
  document.querySelectorAll("[data-product]").forEach(button => {
    button.addEventListener("click", () => {
      order.addProduct(catalog[Number(button.dataset.product)]);
      byId("notice").textContent = "Товар додано.";
      render();
    });
  });
  byId("checkout").addEventListener("click", () => {
    if (!order.products.length) {
      byId("notice").textContent = "Кошик порожній.";
      return;
    }
    customer.addOrder(order);
    order = new Order("Замовлення " + (customer.orders.length + 1));
    byId("notice").textContent = "Демо-замовлення оформлено. Оплата не здійснюється.";
    render();
  });
  byId("reset").addEventListener("click", () => {
    order = new Order("Замовлення " + (customer.orders.length + 1));
    byId("notice").textContent = "Кошик очищено.";
    render();
  });
  const lines = demo();
  console.log(lines.join("\n"));
  byId("output").textContent = lines.join("\n");
  render();
}

if (typeof document !== "undefined") initPage();
if (typeof module !== "undefined") {
  module.exports = { Entity, Product, Order, Customer, demo };
}
