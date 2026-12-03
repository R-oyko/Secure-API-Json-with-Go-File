document.addEventListener("DOMContentLoaded", () => {
  // Confirm student deletion forms without inline onsubmit handlers.
  document.querySelectorAll("form.delete-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      const msg = form.dataset.confirm || "Are you sure?";
      if (!window.confirm(msg)) {
        e.preventDefault();
      }
    });
  });

  // Client-side NIM digits validation on Create Student form.
  const studentForm = document.forms["studentForm"];
  if (studentForm) {
    studentForm.addEventListener("submit", (e) => {
      const nimInput = document.getElementById("nim");
      const nimError = document.getElementById("nimError");
      if (!nimInput || !nimError) return;

      if (!/^[0-9]+$/.test(nimInput.value)) {
        nimError.classList.remove("d-none");
        nimInput.classList.add("is-invalid");
        e.preventDefault();
        return;
      }
      nimError.classList.add("d-none");
      nimInput.classList.remove("is-invalid");
    });
  }
});
