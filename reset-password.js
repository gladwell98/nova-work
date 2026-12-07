
document.addEventListener("DOMContentLoaded", async function () {
  const form = document.getElementById("resetPasswordForm");
  const status = document.getElementById("resetStatus");

form.addEventListener("submit", async function (event) {
  const { data, error } = await supabaseClient.auth.getSession();

if (error || !data.session) {
  status.textContent =
    "Please open a valid password recovery link from your email.";
  form.querySelector("button").disabled = true;
  return;
}
    event.preventDefault();

    const password = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
      status.textContent = "Password must contain at least 8 characters.";
      return;
    }

    if (password !== confirmPassword) {
      status.textContent = "Passwords do not match.";
      return;
    }

    const { error } = await supabaseClient.auth.updateUser({
      password: password
    });

    if (error) {
      status.textContent = "Password update failed. Please use a valid reset link.";
      return;
    }

    status.textContent = "Password updated successfully! You can now log in.";
    form.reset();
  });
});
