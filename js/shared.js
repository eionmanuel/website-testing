"use strict";

const $ = id => document.getElementById(id);

const departments = [
  "College of Computer Studies",
  "College of Engineering",
  "College of Nursing",
  "College of Education",
  "College of Business and Accountancy",
  "College of Hospitality Management",
  "College of Arts and Sciences"
];

const products = [
  {id:1,name:"School Notebook",price:45,category:"Supplies",dept:"All",icon:"📓",stock:30},
  {id:2,name:"Ballpen Set",price:60,category:"Supplies",dept:"All",icon:"🖊️",stock:40},
  {id:3,name:"School ID Lace",price:75,category:"Accessories",dept:"All",icon:"🎫",stock:25},
  {id:4,name:"USB Flash Drive 32GB",price:250,category:"Accessories",dept:"College of Computer Studies",icon:"💾",stock:15},
  {id:5,name:"Programming Book",price:450,category:"Books",dept:"College of Computer Studies",icon:"📘",stock:10},
  {id:6,name:"Scientific Calculator",price:650,category:"Supplies",dept:"College of Engineering",icon:"🧮",stock:12},
  {id:7,name:"Engineering Drawing Set",price:320,category:"Supplies",dept:"College of Engineering",icon:"📐",stock:15},
  {id:8,name:"Nursing Scrubs",price:850,category:"Uniforms",dept:"College of Nursing",icon:"🥼",stock:20},
  {id:9,name:"Stethoscope",price:550,category:"Supplies",dept:"College of Nursing",icon:"🩺",stock:10},
  {id:10,name:"Teaching Materials Kit",price:280,category:"Supplies",dept:"College of Education",icon:"📚",stock:18},
  {id:11,name:"Accounting Workbook",price:390,category:"Books",dept:"College of Business and Accountancy",icon:"📗",stock:15},
  {id:12,name:"Chef Apron",price:350,category:"Uniforms",dept:"College of Hospitality Management",icon:"👨‍🍳",stock:20},
  {id:13,name:"Laboratory Goggles",price:180,category:"Supplies",dept:"College of Arts and Sciences",icon:"🥽",stock:20}
];

const STORE_KEY = "uneeds_demo_v1";

function loadStore() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

const saved = loadStore();

let student = saved.student || null;
let cart = saved.cart || [];
let orders = saved.orders || [];
let activeDept = "All";
let checkout = null;

function save() {
  sessionStorage.setItem(STORE_KEY, JSON.stringify({
    student, cart, orders
  }));
}

function money(value) {
  return "₱" + Number(value).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function productById(id) {
  return products.find(product => product.id === Number(id));
}

function reservedQuantity(id) {
  return cart.find(item => item.id === id)?.qty || 0;
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = productById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function availableStock(product) {
  const sold = orders.reduce((sum, order) => {
    if (order.status === "Cancelled") return sum;

    const item = order.items.find(item => item.id === product.id);
    return sum + (item?.qty || 0);
  }, 0);

  return Math.max(0, product.stock - sold);
}