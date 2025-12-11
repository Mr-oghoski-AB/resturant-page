import "./style.css";
import { home } from "./home.js";
import { menu } from "./menu.js";
import { contact } from "./contact.js";



const tabSwitching = (function () {
  const tabs = document.querySelectorAll("button");
  let contentDiv = document.querySelector("#content");

  const tabCall = () => {
    tabs.forEach((item, index) => {
      item.addEventListener("click", () => {
        switch (index) {
          case 0:
            console.log(item);
            contentDiv.replaceChildren();
            contentDiv.append(home.firstChild, home.secondChild);

            break;

          case 1:
            contentDiv.replaceChildren();
            contentDiv.append(menu.headEle, menu.menuOrder);
            break;

          case 2:
            contentDiv.replaceChildren();
            contentDiv.append(contact.headEle, contact.container);

          default:
            console.log("not working");

            break;
        }
      });
    });
  };

  return {
    tabs,
    tabCall,
  };
})();

tabSwitching.tabCall();
