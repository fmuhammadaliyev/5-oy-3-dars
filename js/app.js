import { updataUi, updataButtons } from "./updataUI.js";
import getData from "./getData.js";

getData()
  .then((data) => {
    updataUi(data);
    updataButtons(data);
  })
  .catch((error) => console.log(error));

btn.onclick = () => {
  document.body.classList.toggle("dark");
};

window.onmousemove = ({ clientY, clientX }) => {
  img.style.cssText = `
  top:${clientY - 125}px;
  left:${clientX - 125}px
  `;
};
