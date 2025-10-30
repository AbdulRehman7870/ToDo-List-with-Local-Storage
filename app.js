let btn1 = document.querySelector(".btn-1");
let input = document.querySelector(".input1");
let content = document.querySelector(".content");
let insert = document.querySelector(".insert");

let tasks = []; // step1: create an array to store all tasks

// step 2 : function to save task to local storage
function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// step3: Load task from local storage when the page loads
window.addEventListener("DOMContentLoaded", () => {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (storedTasks) {
    tasks = storedTasks;
    tasks.forEach((task) => {
      input.value = task.text;
      addTask();

      const lastAdded = document.querySelector(".insert .newDiv:last-child");
      const checkbox = lastAdded.querySelector(".checkbox");
      const para1 = lastAdded.querySelector(".para1");

      if (task.done) {
        checkbox.checked = true;
        para1.classList.add("strikethrough");
      }
    });
    input.value = "";
  }
});

btn1.addEventListener("click", () => {
  // content.innerText = input.value;
  // console.log(content);
  if (input.value == "") {
    alert("Please! Enter a task.");
    return;
  }

  // step4: add task to the array and save it
  tasks.push({ text: input.value, done: false });
  saveToLocalStorage();

  addTask();
  input.value = "";
});

function addTask() {
  // e.preventDefault();
  let Div = document.createElement("div");
  let newDiv = document.createElement("div");
  let para = document.createElement("p");
  let para1 = document.createElement("p");
  let span = document.createElement("span");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.labels = "click me!";
  // checkbox.classList = "checkbox";
  para1.innerText = input.value;
  Div.classList.add("content");
  newDiv.classList.add("newDiv");
  para.classList.add("para");
  para1.classList.add("para1");
  checkbox.classList.add("checkbox");

  insert.append(Div);
  Div.append(newDiv);
  newDiv.append(para);
  para.prepend(span);
  span.append(checkbox);
  para.append(para1);

  checkbox.addEventListener("change", function () {
    if (this.checked) {
      console.log("checkbox is checked");
      para1.classList.add("strikethrough");
    } else {
      console.log("checkbox is unchecked");
      para1.classList.remove("strikethrough");
    }

    // step5: update done state in local storage
    const currentTask = tasks.find((t) => t.text === para1.innerText);
    if (currentTask) {
      currentTask.done = this.checked;
      saveToLocalStorage();
    }
  });

  const icons = document.createElement("div");
  const icon1 = document.createElement("div");
  const icon2 = document.createElement("div");

  icon1.classList.add("fas", "fa-pen-to-square");
  icon2.classList.add("fas", "fa-trash");

  console.log(icon1);
  newDiv.append(icons);
  icons.classList.add("icons");

  icons.append(icon1);
  icons.append(icon2);

  icon1.classList.add("icon1");
  icon2.classList.add("icon2");

  icon1.addEventListener("click", function (event) {
    if (event.type === "click") {
      // para.innerText = input;
      let temp = para1.innerText;
      let input2 = document.createElement("input");
      input2.type = "text";
      // para1.append(input2);
      // para1.remove();
      // console.log(para1.textContent)
      input2.value = para1.innerText;
      input2.classList.add("input2");

      const saveBtn = document.createElement("button");
      const cancelBtn = document.createElement("button");

      saveBtn.innerText = "Save";
      cancelBtn.innerText = "Cancel";

      para.replaceWith(input2);

      icon1.replaceWith(saveBtn);
      icon2.replaceWith(cancelBtn);
      saveBtn.classList.add("btns");
      saveBtn.classList.add("save-btn");
      cancelBtn.classList.add("btns");
      cancelBtn.classList.add("cancel-btn");

      newDiv.classList.add("editDiv");
      icons.style.gap = "10px";

      saveBtn.addEventListener("click", function () {
        para1.innerText = input2.value;
        input2.replaceWith(para);
        saveBtn.replaceWith(icon1);
        cancelBtn.replaceWith(icon2);
        newDiv.classList.remove("editDiv");

        // step6: updated edited text in local storage
        const oldTask = task.find((t) => t.text === temp);
        if (oldTask) {
          oldTask.text = input2.value;
          saveToLocalStorage();
        }
      });

      cancelBtn.addEventListener("click", function () {
        para1.innerText = temp;
        input2.replaceWith(para);
        saveBtn.replaceWith(icon1);
        cancelBtn.replaceWith(icon2);
        newDiv.classList.remove("editDiv");
      });

      input2.focus();
    }
  });

  icon2.addEventListener("click", function () {
    // 🔹 Step 7: Remove from local storage when deleting
    const taskText = para1.innerText;
    tasks = tasks.filter((t) => t.text !== taskText);
    saveToLocalStorage();

    newDiv.remove();
  });
}
