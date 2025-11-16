const concerts = [
  {
    artist: "2hollis",
    location: "Палац спорту, Київ",
    date: "2025-11-3",
  },
  {
    artist: "Snow Strippers",
    location: "",
    date: "2025-11-6",
  },
  {
    artist: "duster",
    location: "Палац спорту, Київ",
    date: "2025-11-9",
  },
  {
    artist: "Lil Uzi Vert",
    location: "МЦКМ (Жовтневий палац), Київ",
    date: "2025-11-4",
  },
  {
    artist: "Playboi Carti",
    location: "",
    date: "2025-11-8",
  },
];

function calculateDaysUntilConcert(concertDate) {
  const today = new Date();
  const concert = new Date(concertDate);

  today.setHours(0, 0, 0, 0);
  concert.setHours(0, 0, 0, 0);

  const diffTime = concert - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  };
  const formatted = date.toLocaleDateString("uk-UA", options);
  return "у " + formatted;
}

function formatConcertOutput(concert, daysUntilConcert) {
  let message = "";
  let cssClass = "concert-item";

  const formattedDate = formatDate(concert.date);

  if (daysUntilConcert === 0) {
    message = `СЬОГОДНІ КОНЦЕРТ! ${concert.artist} грає сьогодні!`;
    cssClass += " alert";
  } else if (daysUntilConcert === 1) {
    message = `Концерт ${concert.artist} відбудеться через ${daysUntilConcert} день (${formattedDate})`;
    cssClass += " info";
  } else if (daysUntilConcert === 5) {
    message = `ОСТАННІЙ ДЕНЬ! Сьогодні останній термін придбання квитка на концерт ${concert.artist}`;
    cssClass += " warning";
  } else if (daysUntilConcert < 5) {
    message = `Концерт ${concert.artist} відбудеться через ${daysUntilConcert} дні (${formattedDate})`;
    cssClass += " info";
  } else {
    message = `Концерт ${concert.artist} відбудеться ${formattedDate} (через ${daysUntilConcert} днів)`;
    cssClass += " concert-item";
  }

  let locationWarning = "";
  if (!concert.location) {
    locationWarning = `<div class="location-warning"> Невідома адреса проведення концерту</div>`;
  }

  return `
        <div class="${cssClass}">
            <div class="concert-title">${concert.artist}</div>
            <div class="concert-date">${formattedDate}</div>
            <div class="details">${message}</div>
            ${
              concert.location
                ? `<div class="details"><strong>Місце:</strong> ${concert.location}</div>`
                : ""
            }
            ${locationWarning}
        </div>
    `;
}

function calculateConcerts() {
  const outputDiv = document.getElementById("output");
  let html = "";

  const sortedConcerts = [...concerts].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  sortedConcerts.forEach((concert) => {
    const daysUntilConcert = calculateDaysUntilConcert(concert.date);
    html += formatConcertOutput(concert, daysUntilConcert);
  });

  outputDiv.innerHTML = html;
}
