
document.addEventListener("DOMContentLoaded", async function () {
    const { data: sessionData } = await supabaseClient.auth.getSession();
  const session = sessionData.session;

  if (!session) {
    window.location.href = "login.html";
    return;
  }

  const { data: adminCheck, error: adminError } =
    await supabaseClient.functions.invoke("admin-check");

  if (adminError || !adminCheck?.isAdmin) {
    document.body.innerHTML =
      "<h2>Access denied. Administrator access required.</h2>";
    return;
  }
  const taskList = document.getElementById("adminTaskList");
  const adminMessage = document.getElementById("adminMessage");
  const addTaskForm = document.getElementById("addTaskForm");

  // Adding tasks is disabled until secure administrator
  // authentication and database permissions are implemented.
  if (addTaskForm) {
    addTaskForm.addEventListener("submit", function (event) {
      event.preventDefault();
      adminMessage.textContent =
        "Task creation is disabled until administrator access is secured.";
    });
  }

  const { data: tasks, error } = await supabaseClient
    .from("tasks")
    .select("id, title, description, category, reward_kes, is_active")
    .order("id", { ascending: true });

  if (error) {
    taskList.textContent = "Unable to load task listings.";
    console.error(error);
    return;
  }

  taskList.innerHTML = "";

  if (!tasks || tasks.length === 0) {
    taskList.textContent = "No tasks found.";
    return;
  }

  tasks.forEach(function (task) {
    const card = document.createElement("article");
    card.className = "task-card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description || "No description.";

    const category = document.createElement("p");
    category.textContent = "Category: " + (task.category || "General");

    const reward = document.createElement("p");
    reward.textContent = "Listed reward: KSh " + (task.reward_kes ?? 0);

    const status = document.createElement("p");
    status.textContent = task.is_active ? "Status: Active" : "Status: Inactive";

    card.append(title, description, category, reward, status);
    taskList.appendChild(card);
  });
});
