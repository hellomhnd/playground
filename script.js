const dateElement = document.querySelector("#today");
const copyButton = document.querySelector(".copy-button");
const copyStatus = document.querySelector(".copy-status");

const today = new Date();
const formattedDate = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
}).format(today);

dateElement.dateTime = today.toISOString().slice(0, 10);
dateElement.textContent = formattedDate;

copyButton.addEventListener("click", async () => {
  const { email } = copyButton.dataset;

  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied to clipboard.";
  } catch {
    copyStatus.textContent = email;
  }
});
