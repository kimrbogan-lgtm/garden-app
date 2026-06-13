// Hardcoded values for the season and plant type
let Season = prompt("Enter a season:").toLowerCase();
let plantType = prompt("Enter a plant type:").toLowerCase(); 

// Variable to hold gardening advice
let advice = "";
let suggest = "";

// Determine advice based on the season
if (Season === "summer") {
    advice += "Water your plants regularly and provide some shade.\n";
} else if (Season === "winter") {
    advice += "Protect your plants from frost with covers.\n";
} else {
    advice += "No advice for this season.\n";
}

// Determine advice based on the plant type
if (plantType === "flower") {
    advice += "Use fertiliser to encourage blooms.";
} else if (plantType === "vegetable") {
    advice += "Keep an eye out for pests!";
} else {
    advice += "No advice for this type of plant.";
}

// Suggest plants that thrive in the given season
if (Season === "summer") {
    suggest += "Perennials, shrubs, and vines, can take the summer heat, but they do so with vibrant colors and stunning foliage.\n";
} else if (Season === "winter") {
    suggest += "Several plants thrive in winter gardens, providing beauty and interest even in the cold months. Some include; Violas, Camelia, Crocuses, and Winter Hardy Roses.\n";
} else {
    suggest += "No suggestions for this season.\n";
}


// Log the generated advice to the console
console.log(advice);
console.log(suggest);

// TODO: Examples of possible features to add:
// - Add detailed comments explaining each block of code.
// - Refactor the code into functions for better readability and modularity.
// - Store advice in an object for multiple plants and seasons.
// - Suggest plants that thrive in the given season.