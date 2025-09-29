const listEl = document.querySelector(".list");
const buttonsListEl = document.querySelector(".buttons-list");

export const updataUi = function (data) {
  listEl.innerHTML = "";
  data.forEach(({ title, body }) => {
    const liEl = document.createElement("li");

    const titleEl = document.createElement("h2");
    titleEl.textContent = title;

    const descEl = document.createElement("p");
    descEl.textContent = body;

    liEl.append(titleEl, descEl);
    listEl.append(liEl);
  });
};

export const updataButtons = function (data) {
  buttonsListEl.innerHTML = "";

  const categories = [...new Set(data.map(({ category }) => category))];

  categories.forEach((category) => {
    const liEl = document.createElement("li");

    const buttonEl = document.createElement("button");
    buttonEl.type = "button";
    buttonEl.textContent = category;

    buttonEl.addEventListener("click", () => {
      updataUi(data.filter((obj) => obj.category === category));
    });

    liEl.append(buttonEl);
    buttonsListEl.append(liEl);
  });
};
