/**
 * Callback Enquiry Form Validation:
 * Exact validation flow for parentName, phone, grade, campus, and email.
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("callbackForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  const fields = {
    parentName: document.getElementById("parentName"),
    phone: document.getElementById("phone"),
    grade: document.getElementById("grade"),
    campus: document.getElementById("campus"),
    email: document.getElementById("email"),
  };

  const showError = (key, message) => {
    const field = fields[key];
    if (!field) return;
    field.closest(".form-field").classList.toggle("invalid", Boolean(message));
    document.getElementById(`${key}Error`).textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
  };

  const validate = () => {
    let valid = true;
    const name = fields.parentName.value.trim();
    const phone = fields.phone.value.replace(/\D/g, "");
    const email = fields.email.value.trim();

    const errors = {
      parentName:
        name.length < 2
          ? "Please enter your name (at least 2 characters)."
          : "",
      phone:
        phone.length !== 10 ? "Enter a valid 10-digit mobile number." : "",
      grade: !fields.grade.value ? "Please select a grade." : "",
      campus: !fields.campus.value ? "Please select a campus." : "",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
        ? "Please enter a valid email address."
        : "",
    };

    Object.entries(errors).forEach(([key, message]) => {
      showError(key, message);
      if (message) valid = false;
    });
    return valid;
  };

  Object.entries(fields).forEach(([key, field]) => {
    if (!field) return;
    field.addEventListener("input", () => {
      if (field.closest(".form-field").classList.contains("invalid")) {
        // Re-check the form as the visitor corrects a value.
        validate();
      }
    });
    field.addEventListener("change", () => {
      if (field.closest(".form-field").classList.contains("invalid")) validate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.add("hidden");
    if (!validate()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    // Front-end demo only. Replace this block with fetch() to your PHP endpoint.
    status.textContent =
      "Thank you! Your details have been validated successfully.";
    status.className = "mt-2 text-center text-xs font-medium text-emerald-600";
    form.reset();
    Object.keys(fields).forEach((key) => showError(key, ""));
  });
});
