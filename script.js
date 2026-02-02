const openModal = document.getElementById("openModal");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const consejos = [
  "Respira profundo, todo estará bien.",
  "Tómate un momento solo para ti.",
  "Descansa, no todo es urgente.",
  "Haz algo que te haga sonreír hoy."
];

openModal.onclick = () => {
  const random = Math.floor(Math.random() * consejos.length);
  document.getElementById("consejoTexto").textContent = consejos[random];
  modal.style.display = "block";
};

closeModal.onclick = () => {
  modal.style.display = "none";
};
