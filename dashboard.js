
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
    const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

if (profileName) {
  profileName.textContent =
    "Name: " + (session.user.user_metadata.full_name || "Nova Work User");
}

if (profileEmail) {
  profileEmail.textContent =
    "Email: " + session.user.email;
}
    const editProfileBtn = document.getElementById("editProfileBtn");
const editProfileForm = document.getElementById("editProfileForm");
const newProfileName = document.getElementById("newProfileName");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const profileMessage = document.getElementById("profileMessage");

editProfileBtn.addEventListener("click", function () {
  editProfileForm.style.display = "block";
  newProfileName.value = session.user.user_metadata.full_name || "";
});

saveProfileBtn.addEventListener("click", async function () {
  const newName = newProfileName.value.trim();

  if (!newName) {
    profileMessage.textContent = "Please enter a name.";
    return;
  }

  const { data, error } = await supabaseClient.auth.updateUser({
    data: { full_name: newName }
  });

  if (error) {
    profileMessage.textContent = "Unable to update your profile.";
    return;
  }

  profileName.textContent = "Name: " + data.user.user_metadata.full_name;
  profileMessage.textContent = "Profile updated successfully!";
  editProfileForm.style.display = "none";
});
const tasksSection = document.getElementById("tasks");

const { data: tasks, error: tasksError } = await supabaseClient
  .from("tasks")
  .select("id, title, description, reward_kes, category")
  .eq("is_active", true);

if (tasksError) {
  console.error("Task loading error:", tasksError);
} else {
  document.getElementById("availableCount").textContent = tasks.length;
  const taskList = document.createElement("div");
  taskList.className = "task-grid";
  const { count: pendingTotal, error: pendingError } =
  await supabaseClient
    .from("task_submissions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", session.user.id)
    .eq("status", "pending");

if (!pendingError) {
  document.getElementById("pendingCount").textContent =
    pendingTotal ?? 0;
}
const { count: completedTotal, error: completedError } =
  await supabaseClient
    .from("task_submissions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", session.user.id)
    .eq("status", "completed");

if (!completedError) {
  document.getElementById("completedCount").textContent =
    completedTotal ?? 0;
}
  tasks.forEach(task => {
    const card = document.createElement("article");
    card.className = "task-card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description || "No description available.";

    const category = document.createElement("p");
    category.textContent = "Category: " + (task.category || "General");

    const taskButton = document.createElement("button");
taskButton.textContent = "View Task";
taskButton.className = "task-button";

taskButton.addEventListener("click", function () {
  window.location.href = "task-details.html?id=" + task.id;
});

card.append(title, description, category, taskButton);
    taskList.appendChild(card);
  });

  tasksSection.appendChild(taskList);
}
  } catch (error) {
    console.error("Dashboard error:", error);
    userEmail.textContent = "Unable to verify your session.";
  }

  logoutBtn.addEventListener("click", async function () {
  const confirmLogout = confirm("Are you sure you want to log out?");

  if (!confirmLogout) {
    return;
  }

  const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Logout failed. Please try again.");
      return;
    }

    window.location.href = "login.html";
  });
});
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
 const supportForm = document.getElementById("supportForm");
const supportStatus = document.getElementById("supportStatus");

if (supportForm) {
  supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    supportStatus.textContent =
      "Demo only — your message has not been sent or stored.";

    supportForm.reset();
  });
}
  });
}
