const receiptInput = document.getElementById("receiptInput");
const extractBtn = document.getElementById("extractBtn");
const preview = document.getElementById("preview");
const loading = document.getElementById("loading");

const merchantInput = document.getElementById("merchant_name");
const dateInput = document.getElementById("date");
const totalInput = document.getElementById("total_amount");
const currencyInput = document.getElementById("currency");

const form = document.getElementById("receiptForm");
const successMessage = document.getElementById("successMessage");

receiptInput.addEventListener("change", () => {
  const file = receiptInput.files[0];

  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
});

extractBtn.addEventListener("click", async () => {
  const file = receiptInput.files[0];

  if (!file) {
    alert("Please upload a receipt image.");
    return;
  }

  loading.style.display = "block";

  const formData = new FormData();
  formData.append("receipt", file);

  try {
    const response = await fetch("/extract", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    merchantInput.value = data.merchant_name || "";
    dateInput.value = data.date || "";
    totalInput.value = data.total_amount || "";
    currencyInput.value = data.currency || "";

  } catch (error) {
    console.error(error);
    alert("Error extracting receipt data.");
  }

  loading.style.display = "none";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const receiptData = {
    merchant_name: merchantInput.value,
    date: dateInput.value,
    total_amount: totalInput.value,
    currency: currencyInput.value,
  };

  localStorage.setItem("receiptData", JSON.stringify(receiptData));

  successMessage.style.display = "block";
});