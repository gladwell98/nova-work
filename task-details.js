
document.addEventListener("DOMContentLoaded", async function () {
  const taskTitle = document.getElementById("taskTitle");
  const taskDescription = document.getElementById("taskDescription");
  const taskCategory = document.getElementById("taskCategory");
  const taskReward = document.getElementById("taskReward");
  const taskMessage = document.getElementById("taskMessage");

  const params = new URLSearchParams(window.location.search);
  const taskId = params.get("id");

  if (!taskId || !/^\d+$/.test(taskId)) {
    taskTitle.textContent = "Task not found";
    taskDescription.textContent = "Please return to the dashboard.";
    return;
  }

  const { data: task, error } = await supabaseClient
    .from("tasks")
    .select("id, title, description, category, reward_kes")
    .eq("id", taskId)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !task) {
    taskTitle.textContent = "Task unavailable";
    taskDescription.textContent = "This task could not be found.";
    return;
  }

  taskTitle.textContent = task.title;
  taskDescription.textContent =
    task.description || "No description available.";
  taskCategory.textContent =
    "Category: " + (task.category || "General");
  taskReward.textContent =
    "Listed reward: KSh " + (task.reward_kes ?? 0);
  taskMessage.textContent =
    "Demo listing only. No earnings or payments are being processed.";
});
const submitButton = document.getElementById("submitTaskBtn");
const submissionStatus = document.getElementById("submissionStatus");

submitButton.disabled = false;

submitButton.addEventListener("click", function () {
  submissionStatus.textContent =
    "Demo only: task submission is not enabled yet.";
});
submitButton.textContent = "Demo Submitted";
submitButton.disabled = true;
submitButton.style.opacity = "0.6";
