let data = document.querySelector("#data");

let newData = new Date();
let month = newData.getMonth() + 1;
let day = newData.getDate();
let year = newData.getFullYear();

data.textContent = `${month}/${day}/${year}`;
