const car = {
    make: "Perodua",
    model: "Myvi",
    year: 2022,
    colour: "Blue",

    displayInfo: function() {
        alert(
            "Car Information:\n" +
            "Make: " + this.make + "\n" +
            "Model: " + this.model + "\n" +
            "Year: " + this.year + "\n" +
            "Colour: " + this.colour
        );
    },

    calculateAge: function() {
        const currentYear = new Date().getFullYear();
        const age = currentYear - this.year;
        alert("Car Age: " + age + " year(s) old.");
    },

    changeColour: function(newColour) {
        this.colour = newColour;
        alert("Car colour has been successfully changed to " + this.colour + ".");
    }
};

car.displayInfo();
car.calculateAge();
car.changeColour("Red");
car.displayInfo();
