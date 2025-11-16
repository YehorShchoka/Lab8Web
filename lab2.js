document
  .getElementById("countryInput")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      const country = this.value.trim();

      if (country) {
        const output = document.getElementById("countriesOutput");
        let currentText = output.textContent.replace("Введені країни: ", "");

        if (currentText) {
          output.textContent =
            "Введені країни: " + currentText + ", " + country;
        } else {
          output.textContent = "Введені країни: " + country;
        }

        this.value = "";
      }
    }
  });

function getAllTableValues() {
  const table = document.getElementById("numbersTable");
  const values = [];

  for (let i = 0; i < table.rows.length; i++) {
    for (let j = 0; j < table.rows[i].cells.length; j++) {
      const value = parseInt(table.rows[i].cells[j].textContent);
      values.push({
        value: value,
        row: i,
        col: j,
        element: table.rows[i].cells[j],
      });
    }
  }

  return values;
}

function findSpecialValues() {
  resetTable();

  const allValues = getAllTableValues();

  const numericValues = allValues.map((item) => item.value);

  const uniqueSorted = [...new Set(numericValues)].sort((a, b) => a - b);

  let thirdMax = null;
  let fifthMin = null;

  if (uniqueSorted.length >= 3) {
    thirdMax = uniqueSorted[uniqueSorted.length - 3];
  }

  if (uniqueSorted.length >= 5) {
    fifthMin = uniqueSorted[4];
  }

  allValues.forEach((item) => {
    if (item.value === thirdMax) {
      item.element.classList.add("third-max");
    }
    if (item.value === fifthMin) {
      item.element.classList.add("fifth-min");
    }
  });

  const infoDiv = document.getElementById("tableInfo");
  let infoHTML = "";

  if (thirdMax !== null) {
    infoHTML += `<p><strong>Третє максимальне значення:</strong> ${thirdMax}</p>`;
  } else {
    infoHTML += `<p><strong>Третього максимального значення не існує</strong> (потрібно щонайменше 3 унікальних чисел)</p>`;
  }

  if (fifthMin !== null) {
    infoHTML += `<p><strong>П'яте мінімальне значення:</strong> ${fifthMin}</p>`;
  } else {
    infoHTML += `<p><strong>П'ятого мінімального значення не існує</strong> (потрібно щонайменше 5 унікальних чисел)</p>`;
  }

  infoDiv.innerHTML = infoHTML;
}

function resetTable() {
  const cells = document.querySelectorAll("#numbersTable td");
  cells.forEach((cell) => {
    cell.classList.remove("third-max", "fifth-min");
  });

  document.getElementById("tableInfo").innerHTML = "";
}
