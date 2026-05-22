let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

const contactsDiv = document.getElementById("contacts");
const addBtn = document.getElementById("addBtn");

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function showContacts() {
  contactsDiv.innerHTML = "";

  contacts.forEach((contact, index) => {

    const div = document.createElement("div");
    div.classList.add("contact");

    div.innerHTML = `
      <p><b>Ім'я:</b> ${contact.name}</p>
      <p><b>Прізвище:</b> ${contact.surname}</p>
      <p><b>Телефон:</b> ${contact.phone}</p>
      <p><b>Email:</b> ${contact.email}</p>

      <button onclick="editContact(${index})">
        Редагувати
      </button>

      <button onclick="deleteContact(${index})">
        Видалити
      </button>
    `;

    contactsDiv.appendChild(div);
  });
}

function addContact() {

  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;

  const newContact = {
    name: name,
    surname: surname,
    phone: phone,
    email: email
  };

  contacts.push(newContact);

  saveContacts();
  showContacts();

  document.getElementById("name").value = "";
  document.getElementById("surname").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
}

function deleteContact(index) {
  contacts.splice(index, 1);

  saveContacts();
  showContacts();
}

function editContact(index) {

  const newName = prompt("Нове ім'я", contacts[index].name);
  const newSurname = prompt("Нове прізвище", contacts[index].surname);
  const newPhone = prompt("Новий телефон", contacts[index].phone);
  const newEmail = prompt("Новий email", contacts[index].email);

  contacts[index] = {
    name: newName,
    surname: newSurname,
    phone: newPhone,
    email: newEmail
  };

  saveContacts();
  showContacts();
}

addBtn.addEventListener("click", addContact);

showContacts();