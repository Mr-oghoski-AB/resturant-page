import "./style.css";
import {home} from "./home.js";
import { menu } from "./menu.js";

console.log('working');


 const contentDiv = document.querySelector("#content");
 console.log(contentDiv)

contentDiv.append(
    home.firstChild,
    home.secondChild
)

