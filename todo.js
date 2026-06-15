 const taskList = document.getElementById("taskList");
 const progress = document.getElementById("progress");

 const quotes = [
     "Small steps every day.",
     "Done is better than perfect.",
     "Focus on progress, not perfection.",
     "Your future self will thank you.",
     "One task at a time."
 ];

 document.getElementById("taskInput")
     .addEventListener("keypress", function(e) {
         if (e.key === "Enter") {
             addTask();
         }
     });

 function addTask() {

     const input = document.getElementById("taskInput");

     if (input.value.trim() === "") {
         alert("Please enter a task!");
         return;
     }

     const li = document.createElement("li");

     li.innerHTML = `
        <div class="task-section">
            <span class="tick">☐</span>
            <span class="task-text">${input.value}</span>
        </div>

        <button class="delete-btn">Delete</button>
    `;

     const taskSection = li.querySelector(".task-section");

     taskSection.addEventListener("click", function() {

         const tick = li.querySelector(".tick");

         if (tick.textContent === "☐") {
             tick.textContent = "✔";
             li.classList.add("completed");
         } else {
             tick.textContent = "☐";
             li.classList.remove("completed");
         }

         updateProgress();
     });

     li.querySelector(".delete-btn")
         .addEventListener("click", function() {

             const confirmDelete = confirm(
                 "🗑️ Are you sure you want to delete this task?"
             );

             if (!confirmDelete) {
                 return;
             }

             li.style.opacity = "0";
             li.style.transform = "translateX(20px)";

             setTimeout(() => {
                 li.remove();
                 updateProgress();
             }, 300);
         });

     taskList.appendChild(li);

     input.value = "";

     updateProgress();
 }

 function updateProgress() {

     const total = document.querySelectorAll("#taskList li").length;

     const completed = document.querySelectorAll(
         "#taskList li.completed"
     ).length;

     progress.textContent = `Completed: ${completed}/${total}`;

     document.getElementById("totalTasks").textContent = total;

     document.getElementById("doneTasks").textContent = completed;

     let percentage = 0;

     if (total > 0) {
         percentage = (completed / total) * 100;
     }

     document.getElementById("progressFill")
         .style.width = percentage + "%";

     document.getElementById("quotes")
         .textContent =
         quotes[Math.floor(Math.random() * quotes.length)];
 }