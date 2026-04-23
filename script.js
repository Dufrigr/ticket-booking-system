document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let tickets = document.getElementById("tickets").value;

    if(name === "" || date === "" || tickets === "") {
        alert("Please fill all fields!");
        return;
    }

    let booking = {
        name: name,
        date: date,
        tickets: tickets
    };

    // Get old bookings or empty array
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Add new booking
    bookings.push(booking);

    // Save back to localStorage
    localStorage.setItem("bookings", JSON.stringify(bookings));

    let message = "Booking Saved Successfully!";
    document.getElementById("result").innerText = message;

    // Clear form
    document.getElementById("bookingForm").reset();
});
function displayBookings() {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let list = document.getElementById("bookingList");

    list.innerHTML = "";

    bookings.forEach(function(b, index) {
        let li = document.createElement("li");

        // Text for booking
        li.innerText = b.name + " | " + b.date + " | " + b.tickets + " tickets";

        // Create Edit button
        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.style.marginLeft = "5px";
        editBtn.style.padding = "2px 6px";
        editBtn.style.background = "#ffc107"; // yellow
        editBtn.style.color = "white";
        editBtn.style.border = "none";
        editBtn.style.borderRadius = "3px";
        editBtn.style.cursor = "pointer";

        editBtn.addEventListener("click", function() {
            // Fill form with existing data
            document.getElementById("name").value = b.name;
            document.getElementById("date").value = b.date;
            document.getElementById("tickets").value = b.tickets;

            // Remove old booking so new submit replaces it
            bookings.splice(index, 1);
            localStorage.setItem("bookings", JSON.stringify(bookings));
            displayBookings(); // refresh list
            updateDashboard();
        });

        // Create Delete button
        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.style.marginLeft = "5px";
        delBtn.style.padding = "2px 6px";
        delBtn.style.background = "red";
        delBtn.style.color = "white";
        delBtn.style.border = "none";
        delBtn.style.borderRadius = "3px";
        delBtn.style.cursor = "pointer";

        delBtn.addEventListener("click", function() {
            bookings.splice(index, 1);
            localStorage.setItem("bookings", JSON.stringify(bookings));
            displayBookings();
            updateDashboard();
        });

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}
const toggleBtn = document.getElementById("toggleListBtn");
const bookingList = document.getElementById("bookingList");

toggleBtn.addEventListener("click", function() {
    if (bookingList.style.display === "none") {
        bookingList.style.display = "block";  // show list
        toggleBtn.innerText = "Hide Bookings"; // change button text
    } else {
        bookingList.style.display = "none";   // hide list
        toggleBtn.innerText = "Show Bookings";
    }
});
function updateDashboard() {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let totalBookings = bookings.length;
    let totalTickets = bookings.reduce((sum, b) => sum + Number(b.tickets), 0);

    document.getElementById("totalBookings").innerText = totalBookings;
    document.getElementById("totalTickets").innerText = totalTickets;
}
function printBookings() {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let content = `<h2 style="text-align:center;">Booking List</h2><hr>`;

bookings.forEach(function(b){
    content +=`<p>
    <strong>Name:</strong>${b.name}<br>
    <strong>Date:<strong>${b.date}<br>
    <strong>Tickets:</strong>${b.tickets}</p>
    <hr>`;
});

   

    let printWindow = window.open('', '', 'width=600,height=600');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
}
displayBookings();
updateDashboard();