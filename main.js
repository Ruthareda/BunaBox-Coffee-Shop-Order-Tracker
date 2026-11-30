// BunaBox - Coffee Shop Order Tracker
// Week One JavaScript Fundamentals Project

// 1. Shop Information (object with nested object)
const shopInfo = {
  name: "BunaBox",
  location: "Addis Ababa",
  owner: "Tigist",
  settings: {
    currency: "ETB",
    taxIncluded: true,
    openHours: "7:00 AM - 8:00 PM",
  },
};

// Update a property on the nested object
shopInfo.settings.dailyGoal = 1000;

let reportHeading = "DAILY REPORT";

// 2. Customer Orders (array of objects with optional notes)
const orders = [
  {
    id: "#001",
    customer: "Kebede",
    item: "Coffee",
    quantity: 2,
    price: 80,
    status: "Paid",
    note: "Extra hot",
  },
  {
    id: "#002",
    customer: "Mekdes",
    item: "Tea",
    quantity: 1,
    price: 40,
    status: "Paid",
  },
  {
    id: "#003",
    customer: "Biniyam",
    item: "Sandwich",
    quantity: 2,
    price: 120,
    status: "Pending",
    note: "No onions",
  },
  {
    id: "#004",
    customer: "Rahel",
    item: "Macchiato",
    quantity: 1,
    price: 100,
    status: "Paid",
  },
  {
    id: "#005",
    customer: "Yohannes",
    item: "Juice",
    quantity: 1,
    price: 90,
    status: "Paid",
    note: "Fresh mango",
  },
  {
    id: "#006",
    customer: "Kalkidan",
    item: "Cake",
    quantity: 2,
    price: 70,
    status: "Pending",
  },
  {
    id: "#007",
    customer: "Elias",
    item: "Coffee",
    quantity: 3,
    price: 80,
    status: "Paid",
    note: "Takeaway",
  },
  {
    id: "#008",
    customer: "Fikir",
    item: "Macchiato",
    quantity: 1,
    price: 100,
    status: "Pending",
  },
];

// 3. Helper Functions (declaration, expression, arrow, default params, callback)

// Function declaration
function getOrderTotal(order) {
  const total = Number(order.quantity) * Number(order.price);
  return total;
}

// Function expression with default parameter
const formatCurrency = function (amount, currency = shopInfo.settings.currency) {
  // Type conversion & comparison check
  const value = Number(amount);
  return `${Number.isInteger(value) ? value : value.toFixed(2)} ${currency}`;
};

// Arrow functions
const isPaidOrder = (order) => order.status === "Paid";
const isPendingOrder = (order) => order.status === "Pending";

// Rest syntax example: sum any number of amounts
function sumAmounts(...amounts) {
  return amounts.reduce((total, num) => total + num, 0);
}

// Callback function example: run a custom formatter on each order
function mapOrdersWithCallback(orderList, callback) {
  const result = [];
  for (const order of orderList) {
    result.push(callback(order));
  }
  return result;
}

// Switch + logical operators for status validation
function describeStatus(status, total) {
  switch (status) {
    case "Paid":
      return total >= 150 ? "Paid (Large Order)" : "Paid";
    case "Pending":
      return "Pending";
    default:
      return "Unknown";
  }
}

// 4. Data Processing (map, filter, find, reduce, spread, destructuring)

// Add calculated total to each order without mutating the original objects
const detailedOrders = mapOrdersWithCallback(orders, (order) => ({
  ...order,
  total: getOrderTotal(order),
}));

const paidOrders = detailedOrders.filter(isPaidOrder);
const pendingOrders = detailedOrders.filter(isPendingOrder);

// Filter by item helper
function getOrdersByItem(orderList, itemName) {
  const target = itemName.trim().toLowerCase();
  return orderList.filter((order) => order.item.toLowerCase() === target);
}

// Find a specific customer's order
function searchCustomerOrder(orderList, customerName) {
  const target = customerName.trim().toLowerCase();
  return orderList.find((order) => order.customer.toLowerCase() === target);
}

// Revenue & outstanding calculations using reduce()
const revenueCollected = paidOrders.reduce((sum, order) => sum + order.total, 0);
const outstandingAmount = pendingOrders.reduce(
  (sum, order) => sum + order.total,
  0
);

// Demonstrate type coercion vs explicit conversion in a helper check
const rawBonus = "0";
const totalOrderValue = sumAmounts(revenueCollected, outstandingAmount) + Number(rawBonus);
const averageOrderValue =
  detailedOrders.length > 0 ? totalOrderValue / detailedOrders.length : 0;

// Find the most expensive order
const mostExpensiveOrder = detailedOrders.reduce((highest, current) =>
  current.total > highest.total ? current : highest
);

// Collect unique items ordered
const uniqueItems = [...new Set(detailedOrders.map((order) => order.item))];

// 5. JSON Serialization & Parsing
const summaryData = {
  shop: shopInfo.name,
  location: shopInfo.location,
  owner: shopInfo.owner,
  totalOrders: detailedOrders.length,
  paidCount: paidOrders.length,
  pendingCount: pendingOrders.length,
  revenueCollected,
  outstandingAmount,
  totalOrderValue,
  averageOrderValue: Number(averageOrderValue.toFixed(2)),
};

const summaryJson = JSON.stringify(summaryData);
const parsedSummary = JSON.parse(summaryJson);

// 6. Print the Daily Report
function printDailyReport() {
  const { name, location, owner } = shopInfo;
  const line = "=".repeat(44);
  const subLine = "-".repeat(44);

  console.log(line);
  console.log(`          ${name.toUpperCase()} COFFEE SHOP`);
  console.log(`              ${reportHeading}`);
  console.log(line);
  console.log("");
  console.log(`Shop: ${name}`);
  console.log(`Location: ${location}`);
  console.log(`Owner: ${owner}`);
  console.log("");

  console.log("CUSTOMER ORDERS");
  console.log(subLine);
  console.log("Order  Customer   Item        Qty  Total  Status");
  console.log(subLine);

  detailedOrders.forEach((order) => {
    const { id, customer, item, quantity, total, status } = order;
    // Optional chaining safely checks if a note exists
    const noteInfo = order.note?.trim() ? ` (${order.note.trim()})` : "";
    const statusLabel =
      status === "Paid" && total > 0 ? describeStatus(status, total) : status;

    console.log(
      `${id.padEnd(7)}${customer.padEnd(11)}${item.padEnd(12)}${String(quantity).padEnd(5)}${String(total).padEnd(7)}${statusLabel}${noteInfo}`
    );
  });

  console.log(subLine);
  console.log("");

  console.log("ORDER SUMMARY");
  console.log(subLine);
  console.log(`Total Orders:          ${parsedSummary.totalOrders}`);
  console.log(`Paid Orders:           ${parsedSummary.paidCount}`);
  console.log(`Pending Orders:        ${parsedSummary.pendingCount}`);
  console.log("");

  console.log("FINANCIAL SUMMARY");
  console.log(subLine);
  console.log(`Revenue Collected:   ${formatCurrency(parsedSummary.revenueCollected)}`);
  console.log(`Outstanding Amount:  ${formatCurrency(parsedSummary.outstandingAmount)}`);
  console.log(`Total Order Value:   ${formatCurrency(parsedSummary.totalOrderValue)}`);
  console.log(`Average Order Value: ${formatCurrency(parsedSummary.averageOrderValue)}`);
  console.log("");

  console.log("MOST EXPENSIVE ORDER");
  console.log(subLine);
  console.log(`Customer: ${mostExpensiveOrder.customer}`);
  console.log(`Item: ${mostExpensiveOrder.item}`);
  console.log(`Order Total: ${formatCurrency(mostExpensiveOrder.total)}`);
  console.log(`Payment Status: ${mostExpensiveOrder.status}`);
  console.log("");

  console.log("UNIQUE ITEMS ORDERED");
  console.log(subLine);
  uniqueItems.forEach((item) => console.log(item));
  console.log("");

  const searchName = "Rahel";
  const foundOrder = searchCustomerOrder(detailedOrders, searchName);
  console.log("CUSTOMER SEARCH");
  console.log(subLine);
  console.log(`Searching for: ${searchName}`);
  if (foundOrder) {
    console.log(`Customer: ${foundOrder.customer}`);
    console.log(`Item: ${foundOrder.item}`);
    console.log(`Quantity: ${foundOrder.quantity}`);
    console.log(`Payment Status: ${foundOrder.status}`);
  } else {
    console.log(`No order found for ${searchName}.`);
  }

  // Filter example check (stored for verification)
  const coffeeOrders = getOrdersByItem(detailedOrders, "Coffee");
  if (coffeeOrders.length > 0) {
    console.log(`Coffee Orders Today: ${coffeeOrders.length}`);
  }

  console.log("");
  console.log(line);
  console.log("             END OF REPORT");
  console.log(line);
}

printDailyReport();
