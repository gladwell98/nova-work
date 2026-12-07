
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.textContent = "Signing in...";

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (error) throw error;

      message.textContent = "Login successful!";

      window.location.href = "dashboard.html";

    } catch (error) {
      message.textContent = error.message;
    }
  });
});
const forgotPassword = document.getElementById("forgotPassword");
const resetMessage = document.getElementById("resetMessage");

if (forgotPassword) {
  forgotPassword.addEventListener("click", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {
      resetMessage.textContent = "Enter your email address first.";
      return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(
      email,
      {
       redirectTo: "https://gladwell98.github.io/nova-work/reset-password.html"
      }
    );

    resetMessage.textContent = error
      ? "Unable to send the reset email. Please try again."
      : "If the account exists, a password reset email will be sent.";
  });
}
