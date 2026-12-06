
document.addEventListener("DOMContentLoaded", async function () {
  const tasksSection = document.querySelector("#tasks");

  try {
    const { data, error } = await supabaseClient
      .from("tasks")
      .select("id, title, description, reward_kes, category")
      .eq("is_active", true);

    if (error) throw error;

    const oldMessage = tasksSection.querySelector("p");
    if (oldMessage) oldMessage.remove();

    if (!data || data.length === 0) {
      tasksSection.insertAdjacentHTML(
        "beforeend",
        "<p>No tasks are available right now.</p>"
      );
      return;
    }

    const grid = document.createElement("div");
    grid.className = "task-grid";

    data.forEach(task => {
      const card = document.createElement("article");
      card.className = "task-card";

      const title = document.createElement("h3");
      title.textContent = task.title;

      const description = document.createElement("p");
      description.textContent = task.description || "No description available.";

      const category = document.createElement("p");
      category.textContent = "Category: " + (task.category || "General");

      const reward = document.createElement("strong");
      reward.textContent = "Reward: KSh " + task.reward_kes;

      card.append(title, description, category, reward);
      grid.appendChild(card);
    });

    tasksSection.appendChild(grid);

  } catch (error) {
    console.error("Could not load tasks:", error);

    tasksSection.insertAdjacentHTML(
      "beforeend",
      "<p>Unable to load tasks. Please try again later.</p>"
    );
  }
});
.task-button {
  background: #d4af37;
  color: #111;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 12px;
  transition: 0.3s;
}

.task-button:hover {
  background: #f1cf58;
  transform: translateY(-2px);
}

