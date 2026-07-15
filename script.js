const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");

navToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const emailByForm = {
  lesson: {
    subject: "Lesson inquiry for Miyagawa Tennis",
    intro: "Hi Reyn, I am interested in lessons."
  },
  partnership: {
    subject: "Partnership inquiry for Miyagawa Tennis",
    intro: "Hi Reyn, I would like to discuss a partnership."
  }
};

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formType = form.dataset.form;
    const config = emailByForm[formType];
    const data = new FormData(form);
    const lines = [config.intro, ""];

    for (const [key, value] of data.entries()) {
      if (String(value).trim()) {
        lines.push(`${key}: ${value}`);
      }
    }

    const mailto = new URL("mailto:rmiyagawa5@gmail.com");
    mailto.searchParams.set("subject", config.subject);
    mailto.searchParams.set("body", lines.join("\n"));
    window.location.href = mailto.toString();

    const note = form.querySelector(".form-note");
    note.textContent = "Your email app should open with the inquiry details filled in.";
  });
});
