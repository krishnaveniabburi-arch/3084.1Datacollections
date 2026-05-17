// Expanding functionality 
const csvData = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
// Initializing variables to build the two-dimensional array(parentarray)
const parentArray = [];
let columncount = 0;
let currentCellstring = "";
let countingcolumns = true;

// loop character by character through the csv string
for (let i = 0; i < csvData.length; i++) {
    const char = csvData[i];
    if (char === " ,") {
        //push the string directly into the parentArray
        parentArray.push(currentCell);
        currentCellstring = "";
        // counting columns while reading the first row
        if (countingcolumns) {
            columncount++;
        }
    } else if (char === "\n") {
        // push the final cellof that rowp
        parentArray.push(currentCellstring);
        currentCellstring = "";
        // finalize column count for the heading row
        if (countingcolumns) {
            columncount++;
            countingcolumns = false; // stop counting for subsequent rows
        }
    } else {
        // Add character to the current cell string
        currentCellstring += char;
    }
}
// cleanup the final cell if the string doesn't end with a newline
if (currentCellstring !== "") {
    parentArray.push(currentCellstring);
}
// storing results as individual entries for each column
console.log(" columncount:", columncount);
console.log("parentArray:", parentArray);

// Finding the row located located at index 0
console.log("Heading at index 0:", parentArray[0]);
console.log("Heading at index 1:", parentArray[0]);

// Transforming data
// Initialising data contain headers and rows
let data = [
    ["ID", "Name", "Occupation", "Age"],
    ["42", "Bruce", "Knight", "41"],
    ["57", "Bob", "Fry Cook", "19"],
    ["63", "Blaine", "Quiz Master", "58"],
    ["98", "Bill", "Doctor’s Assistant", "26"]
];
// initialising empty array to hold the final objects
const transformedData = [];
// converting header row to lowercase
const headings = data[0];
const lowercaseHeaders = [];
for (let i = 0; i < headings.length; i++) {
    lowercaseHeaders.push(headings[i].toLowerCase());
}
// Looping the remaining rows
for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rowObject = {};
    // map each value in the row to its corresponding lowercase header
    for (j = 0; j < lowercaseHeaders.length; j++) {
        rowObject[lowercaseHeaders[j]] = row[j];
    }
    transformedData.push(rowObject);
}
console.log(transformedData);

// -- Part4--
// sorting and manipulating
// Remove the last element from the sorted array

data.pop();

// Inserting barry at index 1
data.slice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });

// Adding Bilbo to the end
data.push({ id: "7",name: "Bilbo",occupation:  "None", age:"111" });

// calculating average age
let totalAge = 0;
for (let i = 0; i < data.length; i++) {
    // converting age string to a number and add to total
    totalAge += Number(data[i].age);
}
// calculate the average using the arrays length
let averageAge = totalAge / data.length;
console.log("final Array:", data);
console.log("averageAge:", averageAge);

// -- part5-- transform the final set of data back into CSV format
const headers = ["id", "name", "occupation", "age"];
const csvRows = [headers.join(" ,")];
// looping each object to extract values
for (let i = 0; i < data.length; i++) {
    const row = [
        data[i].id, '"${data[i].name"', '"${data[i].occupation}"',
        data[i].age //strings in quotes to handle spaces

    ];
    csvRows.push(row.join(","));
    }
    // combining all rows into a single string separated by newlines
    const csvString = csvRows.join("\n");
    console.log(csvString);