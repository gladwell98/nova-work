
document.addEventListener("DOMContentLoaded", async function () {
  const userEmail = document.getElementById("userEmail");
  const logoutBtn = document.getElementById("logoutBtn");

  try {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) throw error;

    const session = data.session;

    if (!session) {
      window.location.href = "login.html";
      return;
    }

    userEmail.textContent = "Logged in as: " + session.user.email;

  } catch (error) {
    console.error("Dashboard error:", error);
    userEmail.textContent = "Unable to verify your session.";
  }

  logoutBtn.addEventListener("click", async function () {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Logout failed. Please try again.");
      return;
    }

    window.location.href = "login.html";
  });
});
