
const menu = (function(){
   
   const headEle = document.createElement('h2');
   const menuOrder = document.createElement('div');
   const paraOne = document.createElement('p');
   const paraTwo = document.createElement('p');
   const paraThree = document.createElement('p');
   const paraFour = document.createElement('p');
   const paraFive = document.createElement('p');
   
   headEle.textContent = "menu"
   paraOne.textContent = "burger ----------------------------------- $2.99"
   paraTwo.textContent = "fires ----------------------------------- $1.99"
   paraThree.textContent = "beef stew ----------------------------------- $4.99"
   paraFour.textContent = "coke ----------------------------------- $0.45"
   paraFive.textContent = "salad ----------------------------------- $0.99"

   menuOrder.append(
    paraOne,
    paraTwo,
    paraThree,
    paraFour,
    paraFive

   )

   menuOrder.classList.add('menuOrder')

   return {
    headEle,
    menuOrder
   }

})();

export {
    menu
}