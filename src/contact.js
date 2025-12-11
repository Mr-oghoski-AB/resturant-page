const contact = (function () {
  const headEle = document.createElement("h2");
  const container = document.createElement("div");
  const phone = document.createElement("p");
  const email = document.createElement("p");

  headEle.textContent = "Contact Us";
  phone.textContent = "123 456 7890";
  email.textContent = "dummymail.mail.com";

  container.append(phone, email);

  return {
    headEle,
    container
  }
})();

export {
    contact
}