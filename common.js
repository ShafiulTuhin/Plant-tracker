const toggleBtn = (id) => {
  const filterButton = document.querySelectorAll(".filterBtn");
  filterButton.forEach((btn) => {
    btn.classList.remove("bg-black", "text-white");
    (btn.classList.add("bg-gray-400"), "text-black");
  });

  const selected = document.getElementById(id);
  selected.classList.remove("bg-gray-400", "text-black");
  selected.classList.add("bg-black", "text-white");

  currentStatus = id;

  if (id == "thrivingBtn") {
    cardContainer.classList.remove("hidden");
    allCards.classList.add("hidden");
    renderThrive();
  } else if (id == "totalBtn") {
    allCards.classList.remove("hidden");
    cardContainer.classList.add("hidden");
  } else if (id == "strugglingBtn") {
    cardContainer.classList.remove("hidden");
    allCards.classList.add("hidden");
    renderStruggle();
  }
};

const totalCount = document.getElementById("total-count");
const thrivingCount = document.getElementById("thriving-count");
const StrugglingCOunt = document.getElementById("struggling-count");
const calculateCount = () => {
  totalCount.innerText = allCards.children.length;
  thrivingCount.innerText = thrivingList.length;
  StrugglingCOunt.innerText = strugglingList.length;
};
