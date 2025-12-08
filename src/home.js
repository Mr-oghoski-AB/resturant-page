import homeImgJpg from "./assets/home_dish.jpg";

const home = (function () {

  const firstChild = document.createElement("div");
  const secondChild = document.createElement("div");
  const headText = document.createElement("h2");
  const smallTextOne = document.createElement("p");
  const smallTexttwo = document.createElement("p");
  const line = document.createElement("hr");
  const homeImg = document.createElement("img");

  headText.textContent = "CONNECT WITH THE FACES BEHIND YOUR FOOD.";
  smallTextOne.textContent =
    "Resident brings chefs from the world's top resturants to host intimate dinners in unique,luxury spaces";
  smallTexttwo.textContent = "Reserve your your taste!";
  homeImg.src = homeImgJpg;

  firstChild.append(headText, line, smallTextOne, smallTexttwo);

  secondChild.append(homeImg);


  return {
    firstChild,
    secondChild,
  };
})();

export { home };
