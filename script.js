const csvData = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
// Initializing variables to build the two-dimensional array(parentarray)
const parentArray = [];
let columncount = 0;
let currentCellstring = "";
let countingcolumns = true;

// loop character by character through the csv string
for (let i = 0; i < csvData.length; i++) {
    const char = csvData[i];
    if (char === " ,"){
        //push the string directly into the parentArray
        parentArray.push(currentCell);
        currentCellstring = "";
        // counting columns while reading the first row
        if (countingcolumns) {
            columncount++;
        }
    }else if (char === "\n") {
        // push the final cellof that rowp
        parentArray.push(currentCellstring);
        currentCellstring = "";
        // finalize column count for the heading row
        if (countingcolumns){
            columncount++;
            countingcolumns = false; // stop counting for subsequent rows
        }
    } else {
        // Add character to the current cell string
        currentCellstring += char;
    }
}
// cleanup the final cell if the string doesn't end with a newline
if (currentCellstring !== ""){
    parentArray.push(currentCellstring);
}
// storing results as individual entries for each column
console.log(" columncount:", columncount);
console.log("parentArray:", parentArray);

// Finding the row located located at index 0
console.log("Heading at index 0:", parentArray[0]);
console.log("Heading at index 1:", parentArray[0]);
