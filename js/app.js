// Pass an input as argument to the function and run the program to see how it works
nicePrint(5);

function nicePrint (variable, color = "silver") {
  if (!checkVariable(variable)) return;
  color = setColor(color);
  createPrintedVariable(variable, color);
}

function checkVariable (variable) {
  if (variable === undefined) return false;
  return true;
}

function setColor (color) {
  switch (color) {
    case "silver": break;
    case "blue": break;
    case "red": break;
    default:
      color = "silver";
      break;
  }
  return color;
}

function createPrintedVariable (variable, color) {
  printedVariable = createParentDiv(color);
  printedVariable.appendChild(createVariableDisplay(variable));
  printedVariable.appendChild(createVariableType(variable));
}

function createParentDiv (color) {
  const container = document.querySelector(".container");
  const printedVariable = document.createElement("div");
  printedVariable.className = `printed-variable ${color}`;
  container.appendChild(printedVariable);
  return printedVariable;
}

function createVariableDisplay (variable) {
  const variableDisplay = document.createElement("div");
  variableDisplay.className = "variable-display";
  let variableDisplayInnerText = null;
  if (isObject(variable)) variableDisplayInnerText = printObject(variable);
  else if (isArray(variable)) variableDisplayInnerText = printArray(variable);
  else variableDisplayInnerText = variable;
  variableDisplay.innerText = variableDisplayInnerText;
  return variableDisplay;
}

function isObject (variable) {
  if (typeof variable === "object" && variable.length === undefined) return true;
  return false;
}

function printObject (object) {
  let printedObject = "";
  for (let obj of Object.entries(object)) printedObject += ` [${obj[0]}: ${obj[1]}] `;
  return printedObject;
}

function isArray (variable) {
  if (typeof variable === "object" && variable.length !== undefined) return true;
  return false;
}

function printArray (array) {
  let printedArray = "";
  for (let index in array) printedArray += ` [${array[index]}] `;
  return printedArray;
}

function createVariableType (variable) {
  const variableTypeDiv = document.createElement("div");
  variableTypeDiv.className = "variable-type";
  variableTypeDiv.innerText = detectVariableType(variable);
  return variableTypeDiv;
}

function detectVariableType (variable) {
  if (isArray(variable)) return "array";
  return typeof variable;
}
