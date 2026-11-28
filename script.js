// ===== ЗАКЛАДКИ =====

const bookmarkInput = document.querySelector("#bookmarkInput");
const addBookmarkBtn = document.querySelector("#addBookmarkBtn");
const bookmarkList = document.querySelector("#bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

let editIndex = null;

function saveBookmarks() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function renderBookmarks() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((url, index) => {
    const li = document.createElement("li");

    const link = document.createElement("a");
    link.href = url;
    link.textContent = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Редагувати";

    editBtn.addEventListener("click", () => {
      bookmarkInput.value = url;
      editIndex = index;
      addBookmarkBtn.textContent = "Зберегти";
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", () => {
      bookmarks.splice(index, 1);
      saveBookmarks();
      renderBookmarks();
    });

    li.append(link, editBtn, deleteBtn);
    bookmarkList.appendChild(li);
  });
}

addBookmarkBtn.addEventListener("click", () => {
  let url = bookmarkInput.value.trim();

  if (!url) {
    alert("Введіть URL!");
    return;
  }

  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  try {
    new URL(url);
  } catch {
    alert("Введіть правильний URL!");
    return;
  }

  if (editIndex !== null) {
    bookmarks[editIndex] = url;
    editIndex = null;
    addBookmarkBtn.textContent = "Додати";
  } else {
    bookmarks.push(url);
  }

  saveBookmarks();
  renderBookmarks();

  bookmarkInput.value = "";
});

renderBookmarks();


// ===== ФОРМА =====

const username = document.querySelector("#username");
const password = document.querySelector("#password");
const saveBtn = document.querySelector("#saveBtn");

const savedData = JSON.parse(localStorage.getItem("formData"));

if (savedData) {
  username.value = savedData.username || "";
  password.value = savedData.password || "";
}

saveBtn.addEventListener("click", () => {
  const formData = {
    username: username.value,
    password: password.value
  };

  localStorage.setItem("formData", JSON.stringify(formData));

  alert("Дані успішно збережено!");
});