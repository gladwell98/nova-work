
document.addEventListener("DOMContentLoaded", async function () {
  console.log("Nova Work is running!");

  try {
    const { data, error } = await supabaseClient
      .from("tasks")
      .select("*")
      .limit(5);

    if (error) {
      console.error("Supabase error:", error.message);
      return;
    }

    console.log("Supabase connection successful!");
    console.log("Tasks:", data);

  } catch (err) {
    console.error("Connection failed:", err);
  }
});

