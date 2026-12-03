// Currency Conversion Rate (1 USD = 130 KES)
const USD_TO_KES = 130;

// State Management
let bookings = JSON.parse(localStorage.getItem("staybook_bookings") || "[]");
let pendingBooking = null;

// Dual Currency Formatter
function formatDualCurrency(usdAmount) {
  const kshAmount = Math.round(usdAmount * USD_TO_KES).toLocaleString();
  const usdFormatted = usdAmount.toLocaleString();
  return {
    ksh: `KES ${kshAmount}`,
    usd: `$${usdFormatted}`,
    combined: `KES ${kshAmount} ($${usdFormatted})`
  };
}

// Initialize Dates & Cities
function init() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextDay = new Date(today);
  nextDay.setDate(today.getDate() + 3);

  const checkInEl = document.getElementById("checkInInput");
  const checkOutEl = document.getElementById("checkOutInput");
  checkInEl.min = today.toISOString().split("T")[0];
  checkInEl.value = tomorrow.toISOString().split("T")[0];
  checkOutEl.value = nextDay.toISOString().split("T")[0];

  const citySelect = document.getElementById("cityFilter");
  [...new Set(HOTELS.map(h => h.city))].sort().forEach(city => {
    const opt = document.createElement("option");
    opt.value = city;
    opt.textContent = city;
    citySelect.appendChild(opt);
  });

  updateBookingCount();
  renderHotels();
}

// Availability & Date Helpers
function datesOverlap(aIn, aOut, bIn, bOut) {
  return aIn < bOut && bIn < aOut;
}

function getRoomsLeft(hotelId, room, checkIn, checkOut) {
  const used = bookings.filter(b =>
    b.hotelId === hotelId &&
    b.roomId === room.id &&
    datesOverlap(checkIn, checkOut, b.checkIn, b.checkOut)
  ).length;
  return room.qty - used;
}

function getNights(checkIn, checkOut) {
  const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.round(diff));
}

// Render Hotel Cards with Dual Pricing
function renderHotels() {
  const city = document.getElementById("cityFilter").value;
  const checkIn = document.getElementById("checkInInput").value;
  const checkOut = document.getElementById("checkOutInput").value;
  const guests = parseInt(document.getElementById("guestsInput").value, 10);
  const minStars = parseInt(document.getElementById("starFilter").value, 10);
  const sortBy = document.getElementById("sortSelect").value;
  const nights = getNights(checkIn, checkOut);

  const grid = document.getElementById("hotelGrid");
  const heading = document.getElementById("resultsHeading");

  if (nights <= 0) {
    grid.innerHTML = `<div class="empty-state">Check-out date must be after check-in date.</div>`;
    return;
  }

  let results = HOTELS
    .filter(h => (city === "ALL" || h.city === city) && h.stars >= minStars)
    .map(hotel => {
      const availableRooms = hotel.rooms
        .filter(r => r.cap >= guests && getRoomsLeft(hotel.id, r, checkIn, checkOut) > 0)
        .sort((a, b) => sortBy === "price-desc" ? b.price - a.price : a.price - b.price);

      const minPrice = availableRooms.length
        ? Math.min(...availableRooms.map(r => r.price))
        : Infinity;

      return { ...hotel, availableRooms, minPrice };
    })
    .filter(h => h.availableRooms.length > 0);

  if (sortBy === "price-asc") {
    results.sort((a, b) => a.minPrice - b.minPrice);
  } else if (sortBy === "price-desc") {
    results.sort((a, b) => b.minPrice - a.minPrice);
  } else if (sortBy === "stars-desc") {
    results.sort((a, b) => b.stars - a.stars || a.minPrice - b.minPrice);
  }

  heading.textContent = `${results.length} Stay${results.length === 1 ? "" : "s"} Available (${nights} night${nights > 1 ? "s" : ""})`;
  grid.innerHTML = "";

  if (results.length === 0) {
    grid.innerHTML = `<div class="empty-state">No rooms match your filters, dates, or guest count.</div>`;
    return;
  }

  results.forEach(hotel => {
    const roomsHTML = hotel.availableRooms.map(room => {
      const left = getRoomsLeft(hotel.id, room, checkIn, checkOut);
      const totalPrice = formatDualCurrency(room.price * nights);
      const nightlyPrice = formatDualCurrency(room.price);
      const tagsHTML = (room.amenities || [])
        .map(tag => `<span class="amenity-tag">${tag}</span>`)
        .join("");

      return `
        <div class="room-item">
          <img class="room-thumb" src="${room.image}" alt="${room.type}" />
          <div class="room-info">
            <strong>${room.type}</strong>
            Sleeps ${room.cap} &bull; ${left} left
            <div class="amenity-tags">${tagsHTML}</div>
          </div>
          <div class="room-price">
            <span class="price-ksh">${totalPrice.ksh}</span>
            <span class="price-usd">${totalPrice.usd}</span>
            <small class="price-rate">${nightlyPrice.ksh} (${nightlyPrice.usd})/night</small>
            <button class="btn-primary btn-sm" onclick="startBooking('${hotel.id}', '${room.id}')">Book</button>
          </div>
        </div>
      `;
    }).join("");

    grid.innerHTML += `
      <article class="hotel-card">
        <img class="hotel-img" src="${hotel.image}" alt="${hotel.name}" />
        <div class="hotel-body">
          <div class="hotel-meta">
            <span class="badge">${hotel.city}</span>
            <span class="stars" title="${hotel.stars} out of 5 stars">${"★".repeat(hotel.stars)}</span>
          </div>
          <h3>${hotel.name}</h3>
          <p class="hotel-desc">${hotel.description}</p>
          <div class="room-list">${roomsHTML}</div>
        </div>
      </article>
    `;
  });
}

// Toggle Payment Method Fields
function togglePaymentFields() {
  const method = document.getElementById("paymentMethod").value;
  const mpesaDiv = document.getElementById("mpesaFields");
  const cardDiv = document.getElementById("cardFields");
  const mpesaInput = document.getElementById("mpesaPhone");
  const cardInput = document.getElementById("cardNumber");
  const submitBtn = document.getElementById("paySubmitBtn");

  mpesaDiv.classList.add("hidden");
  cardDiv.classList.add("hidden");
  mpesaInput.required = false;
  cardInput.required = false;

  if (method === "M-Pesa") {
    mpesaDiv.classList.remove("hidden");
    mpesaInput.required = true;
    submitBtn.textContent = "Send M-Pesa Prompt & Confirm";
  } else if (method === "Card") {
    cardDiv.classList.remove("hidden");
    cardInput.required = true;
    submitBtn.textContent = "Pay with Card & Confirm";
  } else {
    submitBtn.textContent = "Confirm Reservation (Pay at Hotel)";
  }
}

// Booking Flow
function startBooking(hotelId, roomId) {
  const hotel = HOTELS.find(h => h.id === hotelId);
  const room = hotel.rooms.find(r => r.id === roomId);
  const checkIn = document.getElementById("checkInInput").value;
  const checkOut = document.getElementById("checkOutInput").value;
  const guests = parseInt(document.getElementById("guestsInput").value, 10);
  const nights = getNights(checkIn, checkOut);
  const totalUsd = room.price * nights;
  const totalFormatted = formatDualCurrency(totalUsd);

  pendingBooking = { hotel, room, checkIn, checkOut, guests, nights, totalUsd, totalFormatted };

  document.getElementById("bookingSummary").innerHTML = `
    <strong>${hotel.name} (${hotel.city})</strong><br/>
    Room: ${room.type} &bull; ${guests} Guest(s)<br/>
    Dates: ${checkIn} to ${checkOut} (${nights} nights)<br/>
    <strong>Total: ${totalFormatted.combined}</strong>
  `;

  document.getElementById("paymentMethod").value = "M-Pesa";
  togglePaymentFields();
  document.getElementById("bookModal").classList.add("open");
}

function confirmBooking(e) {
  e.preventDefault();
  if (!pendingBooking) return;

  const method = document.getElementById("paymentMethod").value;
  let paymentDetail = method;

  if (method === "M-Pesa") {
    const phone = document.getElementById("mpesaPhone").value.trim();
    paymentDetail = `M-Pesa (${phone})`;
  } else if (method === "Card") {
    const cardNum = document.getElementById("cardNumber").value.replace(/\s+/g, "");
    const last4 = cardNum.slice(-4) || "XXXX";
    paymentDetail = `Card ending in ${last4}`;
  }

  const ref = "BK" + Math.random().toString(36).substring(2, 8).toUpperCase();
  bookings.push({
    ref,
    hotelId: pendingBooking.hotel.id,
    roomId: pendingBooking.room.id,
    hotelName: pendingBooking.hotel.name,
    city: pendingBooking.hotel.city,
    roomType: pendingBooking.room.type,
    checkIn: pendingBooking.checkIn,
    checkOut: pendingBooking.checkOut,
    guests: pendingBooking.guests,
    totalUsd: pendingBooking.totalUsd,
    paymentDetail,
    guestName: document.getElementById("guestName").value.trim(),
    guestEmail: document.getElementById("guestEmail").value.trim()
  });

  localStorage.setItem("staybook_bookings", JSON.stringify(bookings));
  updateBookingCount();
  closeModal("bookModal");
  e.target.reset();
  renderHotels();
  alert(`Booking confirmed!\nReference: ${ref}\nAmount: ${pendingBooking.totalFormatted.combined}\nPayment: ${paymentDetail}`);
}

// View & Cancel Bookings
function openBookingsModal() {
  const list = document.getElementById("bookingsList");
  if (bookings.length === 0) {
    list.innerHTML = `<div class="empty-state">You have no bookings yet.</div>`;
  } else {
    list.innerHTML = bookings.map(b => {
      const priceText = formatDualCurrency(b.totalUsd || b.total || 0).combined;
      return `
        <div class="booking-card">
          <div>
            <strong>${b.hotelName} (${b.city})</strong> — <code>${b.ref}</code><br/>
            <small>${b.roomType} &bull; ${b.checkIn} to ${b.checkOut}</small><br/>
            <small><strong>${priceText}</strong></small><br/>
            <span class="pay-badge">${b.paymentDetail || "Confirmed"}</span>
            <small style="color:var(--muted); display:block; margin-top:2px;">Booked by ${b.guestName}</small>
          </div>
          <button class="btn-danger" onclick="cancelBooking('${b.ref}')">Cancel</button>
        </div>
      `;
    }).join("");
  }
  document.getElementById("myBookingsModal").classList.add("open");
}

function cancelBooking(ref) {
  bookings = bookings.filter(b => b.ref !== ref);
  localStorage.setItem("staybook_bookings", JSON.stringify(bookings));
  updateBookingCount();
  openBookingsModal();
  renderHotels();
}

function updateBookingCount() {
  document.getElementById("bookingCount").textContent = bookings.length;
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

init();
