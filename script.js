//Get all cards section
const allCards = document.getElementById("allCards");
//Item store for thrive and struggle elements
let allPlantList = [
  { plantName: "Rose", status: "None" },
  { plantName: "Lily", status: "None" },
];
let thrivingList = [];
let strugglingList = [];
let currentStatus = "all";

//function for count
calculateCount();

//Added Element into Thrive
const mainContainer = document.querySelector("main");
mainContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("thriving-add-btn")) {
    const parent = e.target.parentNode.parentNode;
    //Getting data from Item
    const plantName = parent.querySelector(".plant-name").innerText;
    const latinName = parent.querySelector(".latin-name").innerText;
    const light = parent.querySelector(".light").innerText;
    const water = parent.querySelector(".water").innerText;
    const status = parent.querySelector(".status").innerText;
    const notes = parent.querySelector(".notes").innerText;

    parent.querySelector(".status").innerText = "Thrive";
    const cardInfo = {
      plantName,
      latinName,
      light,
      water,
      status: "Thrive",
      notes,
    };
    const plantExist = thrivingList.find(
      (item) => item.plantName == cardInfo.plantName,
    );

    if (!plantExist) thrivingList.push(cardInfo);
    // console.log(thrivingList);
    // Remove the item from strugglingList
    strugglingList = strugglingList.filter(
      (item) => item.plantName !== cardInfo.plantName,
    );
    calculateCount();
    // rendering depend on changing status
    if (currentStatus == "strugglingBtn") {
      renderStruggle();
    }
  } else if (e.target.classList.contains("struggling-add-btn")) {
    const parent = e.target.parentNode.parentNode;
    //Getting data from Item
    const plantName = parent.querySelector(".plant-name").innerText;
    const latinName = parent.querySelector(".latin-name").innerText;
    const light = parent.querySelector(".light").innerText;
    const water = parent.querySelector(".water").innerText;
    const status = parent.querySelector(".status").innerText;
    const notes = parent.querySelector(".notes").innerText;

    parent.querySelector(".status").innerText = "Struggle";
    const cardInfo = {
      plantName,
      latinName,
      light,
      water,
      status: "Struggle",
      notes,
    };
    //Check the is is exists or not
    const plantExist = strugglingList.find(
      (item) => item.plantName == cardInfo.plantName,
    );
    // pushing items into the array
    if (!plantExist) strugglingList.push(cardInfo);
    // console.log(strugglingList);
    // Remove the item from thrivingList
    thrivingList = thrivingList.filter(
      (item) => item.plantName !== cardInfo.plantName,
    );

    calculateCount();
    // rendering depend on changing status
    if (currentStatus == "thrivingBtn") {
      renderThrive();
    }
  }
});

// Rendering thrive elements
const cardContainer = document.getElementById("cardContainer");
const renderThrive = () => {
  cardContainer.innerHTML = "";
  for (let thrive of thrivingList) {
    // console.log(thrive);

    const thriveCard = document.createElement("div");
    thriveCard.classList =
      "card flex justify-between p-4 border-2 border-gray-300";

    thriveCard.innerHTML = `
      <div>
            <h2 class="plant-name text-2xl">${thrive.plantName}</h2>
            <p class="latin-name text-[#808080]">${thrive.latinName}</p>
            <p class="light inline-block bg-gray-200 px-2 rounded-lg py-1 mt-4">
              Bring Indicate
            </p>
            <p class="water inline-block bg-gray-200 px-2 rounded-lg py-1 ml-4">
              Weekly
            </p>
            <p
              class="status border-1 border-gray-400 lg:w-1/12 w-5/12 text-center mt-4 py-1 rounded-lg text-[#808080]"
            >
             ${thrive.status}
            </p>
            <p class="notes mt-4 text-[#808080]">
              New leaf unfurling by the east window
            </p>
            <div class="mt-4 space-x-5">
              <button
                class="thriving-add-btn border-1 border-green-500 text-green-500 p-2 cursor-pointer"
              >
                Thriving
              </button>
              <button
                class="struggling-add-btn border-1 border-red-500 text-red-500 p-2 cursor-pointer"
              >
                Struggling
              </button>
            </div>
          </div>
          <div>
            <button
              class="border-2 border-red-400 bg-red-200 reounded-lg md:px-4 px-2 cursor-pointer text-red-700 font-semibold"
            >
              Delete
            </button>
          </div>
    `;
    cardContainer.appendChild(thriveCard);
  }
};

// Rendering struggle elements
const renderStruggle = () => {
  cardContainer.innerHTML = "";
  for (let struggle of strugglingList) {
    // console.log(struggle);

    const struggleCard = document.createElement("div");
    struggleCard.classList =
      "card flex justify-between p-4 border-2 border-gray-300";

    struggleCard.innerHTML = `
      <div>
            <h2 class="plant-name text-2xl">${struggle.plantName}</h2>
            <p class="latin-name text-[#808080]">${struggle.latinName}</p>
            <p class="light inline-block bg-gray-200 px-2 rounded-lg py-1 mt-4">
             ${struggle.light}
            </p>
            <p class="water inline-block bg-gray-200 px-2 rounded-lg py-1 ml-4">
              ${struggle.water}
            </p>
            <p
              class="status border-1 border-gray-400 lg:w-1/12 w-5/12 text-center mt-4 py-1 rounded-lg text-[#808080]"
            >
             ${struggle.status}
            </p>
            <p class="notes mt-4 text-[#808080]">
             ${struggle.notes}
            </p>
            <div class="mt-4 space-x-5">
              <button
                class="thriving-add-btn border-1 border-green-500 text-green-500 p-2 cursor-pointer"
              >
                Thriving
              </button>
              <button
                class="struggling-add-btn border-1 border-red-500 text-red-500 p-2 cursor-pointer"
              >
                Struggling
              </button>
            </div>
          </div>
          <div>
            <button
              class="border-2 border-red-400 bg-red-200 reounded-lg md:px-4 px-2 cursor-pointer text-red-700 font-semibold"
            >
              Delete
            </button>
          </div>
    `;
    cardContainer.appendChild(struggleCard);
  }
};
