// Get all buttons
const totalBtn = document.getElementById("totalBtn");
const thrivingBtn = document.getElementById("thrivingBtn");
const strugglingBtn = document.getElementById("strugglingBtn");

// Get counts for items
const totalCount = document.getElementById("total");
const thrivingCount = document.getElementById("thrivingCount");
const strugglingCount = document.getElementById("strugglingCount");

// Get all cards button
const allCards = document.getElementById("allCards");

let thrivingList = [];
let strugglingList = [];

const calculateTotal = () => {
  totalCount.innerText = allCards.children.length;
  thrivingCount.innerText = thrivingList.length;
  strugglingCount.innerText = strugglingList.length;
};
calculateTotal();

// const toggleBtn = (id) => {
//   // Remove current bg and color
//   totalBtn.classList.remove("bg-black", "text-white");
//   thrivingBtn.classList.remove("bg-black", "text-white");
//   strugglingBtn.classList.remove("bg-black", "text-white");
//   // Add bg-color after click a button
//   totalBtn.classList.add("bg-gray-400", "text-black");
//   thrivingBtn.classList.add("bg-gray-400", "text-black");
//   strugglingBtn.classList.add("bg-gray-400", "text-black");

//   // Get selected Btn to effect after click
//   const selectedBtn = document.getElementById(id);
//   //Remove bg-color for selected button first
//   selectedBtn.classList.remove("bg-gray-400", "text-white");
//   //Then add new bg-color fo the selected button
//   selectedBtn.classList.add("bg-black", "text-white");
// };

const toggleBtn = (id) => {
  //Removing and adding bg-color by using foreach
  const buttons = document.querySelectorAll(".fiterBtn");
  buttons.forEach((btn) => {
    btn.classList.remove("bg-black", "text-white");
    btn.classList.add("bg-gray-400", "text-black");
  });
  // Get selected Btn to effect after click
  const selectedBtn = document.getElementById(id);
  //Remove bg-color for selected button first
  selectedBtn.classList.remove("bg-gray-400", "text-white");
  //Then add new bg-color fo the selected button
  selectedBtn.classList.add("bg-black", "text-white");
};
