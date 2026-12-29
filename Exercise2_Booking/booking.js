function Booking(customerName, movieName, timeSlot, numberOfTickets) {
    this.customerName = customerName;
    this.movieName = movieName;
    this.timeSlot = timeSlot;
    this.numberOfTickets = numberOfTickets;
}

Booking.prototype.calculateTotalPrice = function() {
    let ticketPrice = 0;

    switch (this.movieName) {
        case "Avengers: Endgame":
            ticketPrice = 18;
            break;
        case "The Lion King":
            ticketPrice = 15;
            break;
        case "Joker":
            ticketPrice = 16;
            break;
        default:
            ticketPrice = 15;
    }

    if (this.timeSlot === "Evening") {
        ticketPrice += 3;
    } else if (this.timeSlot === "Morning") {
        ticketPrice -= 2;
    }

    return ticketPrice * this.numberOfTickets;
};

document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();
    const movieName = document.getElementById("movieName").value;
    const timeSlot = document.getElementById("timeSlot").value;
    const numberOfTickets = parseInt(document.getElementById("numberOfTickets").value, 10);

    const newBooking = new Booking(customerName, movieName, timeSlot, numberOfTickets);
    const totalPrice = newBooking.calculateTotalPrice();

    alert(
        "Booking Confirmed!\n" +
        "Customer: " + newBooking.customerName + "\n" +
        "Movie: " + newBooking.movieName + "\n" +
        "Time Slot: " + newBooking.timeSlot + "\n" +
        "Tickets: " + newBooking.numberOfTickets + "\n" +
        "Total Price: RM " + totalPrice.toFixed(2)
    );

    document.getElementById("output").innerHTML =
        "<h3>Booking Summary</h3>" +
        "<p><strong>Customer Name:</strong> " + newBooking.customerName + "</p>" +
        "<p><strong>Movie:</strong> " + newBooking.movieName + "</p>" +
        "<p><strong>Time Slot:</strong> " + newBooking.timeSlot + "</p>" +
        "<p><strong>Number of Tickets:</strong> " + newBooking.numberOfTickets + "</p>" +
        "<p><strong>Total Price:</strong> RM " + totalPrice.toFixed(2) + "</p>";
});
