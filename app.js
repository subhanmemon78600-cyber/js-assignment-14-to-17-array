// 1. Empty array using literal notation
var studentsLiteral = [];

// 2. Empty array using object notation
var studentsObject = new Array();

// 3. String array
var stringArray = ["Apple", "Banana", "Mango"];

// 4. Number array
var numberArray = [10, 20, 30, 40];

// 5. Boolean array
var booleanArray = [true, false, true];

// 6. Mixed array
var mixedArray = ["Ali", 22, true, null];

// 7. Mobile networks in Pakistan
var mobileNetworks = ["Jazz", "Zong", "Ufone", "Telenor"];

// 8. Education qualifications in Pakistan
var qualifications = [
    "SSC",
    "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD"
];

// Show qualifications in browser
document.write("<h2>Qualifications:</h2>");

for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

// 9. Declare and initialize empty array
var topMovies2015 = [];

// Add movies one by one
topMovies2015.push("Jurassic World");
topMovies2015.push("Furious 7");
topMovies2015.push("Avengers: Age of Ultron");
topMovies2015.push("Inside Out");

// Display in browser
document.write("<h2>Top Movies of 2015</h2>");

for (var i = 0; i < topMovies2015.length; i++) {
    document.write((i + 1) + ") " + topMovies2015[i] + "<br>");
}

// Display array length
document.write("<br><b>Length of the array:</b> " + topMovies2015.length);


// Declare and initialize array with favorite cars
var favoriteCars = ["BMW", "Audi", "Toyota", "Honda", "Mercedes"];

// Show in browser
document.write("<h2>Favorite Cars</h2>");
document.write("Array: " + favoriteCars + "<br><br>");

// a. First index of the array
document.write("a) First index of the array: " + 0 + "<br>");

// b. Car at first index of the array
document.write("b) Car at first index of the array: " + favoriteCars[0] + "<br>");

// c. Last index of the array
document.write("c) Last index of the array: " + (favoriteCars.length - 1) + "<br>");

// d. Car at last index of the array
document.write("d) Car at last index of the array: " + favoriteCars[favoriteCars.length - 1]);


// Store student names
var students = ["Ali", "Ahmed", "Sara"];

// Store scores of students
var scores = [420, 380, 450];

// Total marks
var totalMarks = 500;

// Display result
document.write("<h2>Student Results</h2>");

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;

    document.write(
        "Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}


// Initialize array with color names
var colors = ["Red", "Green", "Blue"];
document.write("<b>Initial Colors:</b> " + colors + "<br><br>");

// a) Add color to the beginning
var colorStart = prompt("Enter a color to add at the beginning:");
colors.unshift(colorStart);
document.write("<b>After adding color at beginning:</b> " + colors + "<br><br>");

// b) Add color to the end
var colorEnd = prompt("Enter a color to add at the end:");
colors.push(colorEnd);
document.write("<b>After adding color at end:</b> " + colors + "<br><br>");

// c) Add two more colors to the beginning
colors.unshift("Purple", "Orange");
document.write("<b>After adding two more colors at beginning:</b> " + colors + "<br><br>");

// d) Delete the first color
colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

// e) Delete the last color
colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

// f) Add color at user-defined index
var addIndex = prompt("At which index do you want to add a color?");
var addColor = prompt("Enter the color name:");
colors.splice(addIndex, 0, addColor);
document.write("<b>After adding color at index " + addIndex + ":</b> " + colors + "<br><br>");

// g) Delete color(s) from user-defined index
var deleteIndex = prompt("At which index do you want to delete color(s)?");
var deleteCount = prompt("How many colors do you want to delete?");
colors.splice(deleteIndex, deleteCount);
document.write("<b>After deleting color(s):</b> " + colors);

// Store student scores in an array
var scores = [320, 230, 480, 120];

// Display original array
document.write("<b>Scores of Students:</b> " + scores + "<br><br>");

// Sort array in ascending order
scores.sort(function(a, b) {
    return a - b;
});

// Display sorted array
document.write("<b>Ordered Scores of Students:</b> " + scores);

// Given array
var fruits = ["strawberry", "apple", "orange", "banana"];

// Display original array
document.write("<b>Original Array:</b> " + fruits + "<br><br>");

// Sort array alphabetically
fruits.sort();

// Display sorted array
document.write("<b>Sorted Array:</b> " + fruits);

// Initialize array with city names
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// Copy 3 elements to selectedCities array
var selectedCities = cities.slice(0, 3);

// Display in browser
document.write("<b>Cities list:</b> " + cities + "<br><br>");
document.write("<b>Selected cities list:</b> " + selectedCities);

// Given array
var arr = ["This ", " is ", " my ", " cat"];

// Create single string using join()
var singleString = arr.join("");

// Display in browser
document.write("<b>Array elements:</b> " + arr + "<br><br>");
document.write("<b>Joined string:</b> " + singleString);

// Create an empty array
var fifoQueue = [];

// Store values one by one (enqueue)
fifoQueue.push("Keyboard");
fifoQueue.push("Mouse");
fifoQueue.push("Printer");
fifoQueue.push("Monitor");

// Display original array
document.write("<b>Original FIFO Queue:</b> " + fifoQueue + "<br><br>");

// Access values in order (dequeue)
document.write("<b>Accessing values in FIFO order:</b><br>");
while(fifoQueue.length > 0) {
    var item = fifoQueue.shift(); // removes first element
    document.write(item + "<br>");
}

