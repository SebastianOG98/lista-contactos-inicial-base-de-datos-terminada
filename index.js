import contactService from "./contacts.js";

const form = document.querySelector("#main-contacts-form");
const nameInput = document.querySelector("#main-contact-name-input");
const phoneInput = document.querySelector("#main-contact-phone-input");
const formBtn = document.querySelector("#main-contacts-form-submit-btn");
const contactTemplate = document.querySelector("#contacts-list-item-template");
const contactsList = document.querySelector("#contacts-list");

const NAME_REGEX = /^[A-Z][a-zÀ-ÿ]*[ ][A-Z][a-zñÀ-ÿ]{3,}$/;

const PHONE_REGEX = /^[0](212|412|422|416|426|414|424)[0-9]{7}$/;

const isNameValid = (name) => NAME_REGEX.test(name);
const isPhoneValid = (phone) => PHONE_REGEX.test(phone);

const resetStateInput = (input) => {
  input.classList.remove("input-incorrect");
  input.classList.remove("input-correct");
};

const handleRenderStateInput = (input, isValid) => {
  const textElement = input.nextElementSibling;

  if (input.value === "") {
    resetStateInput(input);
    textElement?.classList.remove("show-text");
    return;
  }

  if (isValid) {
    input.classList.add("input-correct");
    input.classList.remove("input-incorrect");
    textElement?.classList.remove("show-text");
  } else {
    input.classList.add("input-incorrect");
    input.classList.remove("input-correct");
    textElement?.classList.add("show-text");
  }
};

const handleRenderStateFormBtn = () => {
  const nameValid = isNameValid(nameInput.value);
  const phoneValid = isPhoneValid(phoneInput.value);
  formBtn.disabled = !(nameValid && phoneValid);
};

const renderContactItem = (contact) => {
  //1. Obtener el contenido del template
  const clonedItem = document.importNode(contactTemplate.content, true);
  const item = clonedItem.children[0];
  //2. Seleccionar los elementos
  const itemNameInput = item.querySelector(
    'input[name="contacts-list-item-name-input"]',
  );
  const itemPhoneInput = item.querySelector(
    'input[name="contacts-list-item-phone-input"]',
  );

  itemNameInput.setAttribute("value", contact.name);
  itemPhoneInput.setAttribute("value", contact.phone);

  item.dataset.contactId = contact.id;

  return item;
};

nameInput.addEventListener("input", (e) => {
  const valid = isNameValid(e.target.value);
  handleRenderStateInput(e.target, valid);
  handleRenderStateFormBtn();
});

phoneInput.addEventListener("input", (e) => {
  const valid = isPhoneValid(e.target.value);
  handleRenderStateInput(e.target, valid);
  handleRenderStateFormBtn();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newContact = await contactService.addOne({
    name: nameInput.value,
    phone: phoneInput.value,
  });
  const listItem = renderContactItem(newContact);
  contactsList.appendChild(listItem);
});

contactsList.addEventListener("click", async (e) => {
  const deleteBtn = e.target.closest(".contacts-list-item-btn-delete");
  const editBtn = e.target.closest(".contacts-list-item-btn-edit");

  if (deleteBtn) {
    const li = deleteBtn.closest(".contacts-list-item");
    const contactId = li.dataset.contactId;
    await contactService.deleteOneById(contactId);
    li.remove();
  }

  if (editBtn) {
    const li = editBtn.closest(".contacts-list-item");
    const status = li.dataset.status;
    const liNameInput = li.querySelector(
      'input[name="contacts-list-item-name-input"]',
    );
    const liPhoneInput = li.querySelector(
      'input[name="contacts-list-item-phone-input"]',
    );

    // Cuando no se esta editando
    if (status === "view") {
      li.dataset.status = "editing";
      liNameInput.removeAttribute("readonly");
      liPhoneInput.removeAttribute("readonly");
    }
    // Cuando se esta editando
    if (status === "editing") {
      const nameValid = isNameValid(liNameInput.value);
      const phoneValid = isPhoneValid(liPhoneInput.value);

      if (!nameValid || !phoneValid) {
        handleRenderStateInput(liNameInput, nameValid);
        handleRenderStateInput(liPhoneInput, phoneValid);
        return;
      }

      resetStateInput(liNameInput);
      resetStateInput(liPhoneInput);

      await contactService.updateOneById(li.dataset.contactId, {
        name: liNameInput.value,
        phone: liPhoneInput.value,
      });

      li.dataset.status = "view";
    }
  }
});

window.onload = async () => {
  const contacts = await contactService.setContactsFromServer();
  for (const contact of contacts) {
    const listItem = renderContactItem(contact);
    contactsList.appendChild(listItem);
  }
};
