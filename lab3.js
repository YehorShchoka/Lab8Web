class Product {
  constructor(quantity, price) {
    this.quantity = quantity;
    this.price = price;
  }

  getCost() {
    return this.quantity * this.price;
  }

  getDescription() {
    return `Товар: ${this.quantity} шт. × ${
      this.price
    } грн = ${this.getCost().toFixed(2)} грн`;
  }

  getTableRow() {
    return {
      type: "Товар",
      name: "-",
      quantity: this.quantity,
      price: this.price,
      grade: "-",
      cost: this.getCost(),
    };
  }
}

class Markers extends Product {
  constructor(quantity, price, name, grade) {
    super(quantity, price);
    this.name = name;
    this.grade = grade;
  }

  getCost() {
    const baseCost = super.getCost();
    const gradeMultiplier = 1 / this.grade;
    return baseCost * gradeMultiplier;
  }

  getDescription() {
    const baseDescription = super.getDescription();
    const gradeNames = { 1: "найкращий", 2: "середній", 3: "базовий" };
    return `Фломастери "${this.name}" (сорт: ${gradeNames[this.grade]}): ${
      this.quantity
    } шт. × ${this.price} грн × коеф. ${(1 / this.grade).toFixed(
      2
    )} = ${this.getCost().toFixed(2)} грн`;
  }

  getTableRow() {
    const gradeNames = { 1: "Найкращий", 2: "Середній", 3: "Базовий" };
    return {
      type: "Фломастери",
      name: this.name,
      quantity: this.quantity,
      price: this.price,
      grade: gradeNames[this.grade],
      cost: this.getCost(),
    };
  }
}

let products = [];

function calculateCost() {
  const quantity = parseInt(document.getElementById("quantity").value);
  const price = parseFloat(document.getElementById("price").value);
  const name = document.getElementById("name").value;
  const grade = parseInt(document.getElementById("grade").value);

  const basicProduct = new Product(quantity, price);
  const markers = new Markers(quantity, price, name, grade);

  const resultDiv = document.getElementById("calculation-result");
  resultDiv.innerHTML = `
        <h3>Результати розрахунків:</h3>
        <p><strong>Базовий товар:</strong> ${basicProduct.getDescription()}</p>
        <p><strong>Фломастери з урахуванням сорту:</strong> ${markers.getDescription()}</p>
        <p><strong>Різниця у вартості:</strong> ${(
          markers.getCost() - basicProduct.getCost()
        ).toFixed(2)} грн</p>
        <p><strong>Коефіцієнт впливу сорту:</strong> ${(1 / grade).toFixed(
          2
        )}</p>
    `;
}

function addToTable() {
  const quantity = parseInt(document.getElementById("quantity").value);
  const price = parseFloat(document.getElementById("price").value);
  const name = document.getElementById("name").value;
  const grade = parseInt(document.getElementById("grade").value);

  const markers = new Markers(quantity, price, name, grade);
  products.push(markers);

  updateTable();
}

function updateTable() {
  const tableBody = document.getElementById("products-body");
  const summaryDiv = document.getElementById("summary");

  tableBody.innerHTML = "";

  let totalMarkers = 0;
  let markersCount = 0;

  products.forEach((product, index) => {
    const rowData = product.getTableRow();
    const row = document.createElement("tr");

    row.classList.add("markers-total");
    totalMarkers += rowData.cost;
    markersCount++;

    row.innerHTML = `
            <td>${rowData.type}</td>
            <td>${rowData.name}</td>
            <td>${rowData.quantity}</td>
            <td>${rowData.price.toFixed(2)}</td>
            <td>${rowData.grade}</td>
            <td>${rowData.cost.toFixed(2)} грн</td>
        `;

    tableBody.appendChild(row);
  });

  summaryDiv.innerHTML = `
        <h3>Підсумки:</h3>
        <p><strong>Загальна вартість всіх товарів:</strong> ${totalMarkers.toFixed(
          2
        )} грн</p>
        <p><strong>Середня вартість фломастерів з урахуванням сорту:</strong> ${
          markersCount > 0 ? (totalMarkers / markersCount).toFixed(2) : 0
        } грн</p>
    `;
}

function clearTable() {
  products = [];
  updateTable();
  document.getElementById("summary").innerHTML = "";
}
