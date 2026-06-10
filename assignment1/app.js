// Todo 입력창, 중요도 선택창, 추가 버튼, 메시지 영역, 목록 영역을 가져옵니다.
const todoInput = document.getElementById("todo-input");
const importanceSelect = document.getElementById("importance-select");
const addTodoButton = document.getElementById("add-todo-button");
const messageText = document.getElementById("message-text");
const todoList = document.getElementById("todo-list");

// 날짜 이동 버튼과 선택된 날짜 표시 영역을 가져옵니다.
const previousDateButton = document.getElementById("previous-date-button");
const nextDateButton = document.getElementById("next-date-button");
const selectedDateText = document.getElementById("selected-date-text");

// 필터 탭 버튼들을 가져옵니다.
const filterTabs = document.querySelectorAll(".filter-tab");

// 로컬스토리지에 Todo 데이터를 저장할 때 사용할 key입니다.
const TODO_STORAGE_KEY = "vanilla-js-todos";

// 현재 선택된 날짜입니다.
// 기본값은 오늘 날짜입니다.
let selectedDate = new Date();

// 현재 선택된 필터 상태입니다.
// all: 전체, active: 진행 중, completed: 완료
let currentFilter = "all";

// 로컬스토리지에서 Todo 데이터를 불러오는 함수입니다.
function loadTodosFromLocalStorage() {
  const savedTodos = localStorage.getItem(TODO_STORAGE_KEY);

  // 저장된 데이터가 없다면 빈 배열을 반환
  if (savedTodos === null) {
    return [];
  }

  try {
    // JSON 문자열을 JavaScript 배열로 변환
    const parsedTodos = JSON.parse(savedTodos);

    // 배열일때만 Todo로 사용
    if (Array.isArray(parsedTodos)) {
      return parsedTodos;
    }

    return [];

  } catch (error) {
    // JSON 형식이 잘못되었더라도, 앱이 멈추지 않게 빈배열을 반환
    return [];
  }
}

// Todo 데이터를 로컬스토리지에 저장하는 함수입니다.
function saveTodosToLocalStorage() {
  // JavaScript 배열을 JSON 문자열로 변환해서 저장합니다.
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

// Todo 데이터를 저장할 배열입니다.
// 페이지가 처음 실행될 때 로컬스토리지에서 데이터를 불러옵니다.
let todos = loadTodosFromLocalStorage();

// Date 객체를 YYYY-MM-DD 형태의 문자열로 변환하는 함수입니다.
// Todo를 날짜별로 구분하기 위한 값으로 사용합니다.
function formatDateKey(date) {

    // JavaScript의 월은 0부터 시작하기에 1월이 0, 2월이 1로 나온다.
    // padStart(2, "0")은 한 자리로 표시되는 숫자를 두 자리로 맞춰준다. ex) 6 -> 06 
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// 화면에 보여줄 날짜 텍스트를 만드는 함수입니다.
function formatDisplayDate(date) {

    // toLocaleDateString -> 한국어 날짜 형식으로 바꿔준다.
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

// 현재 선택된 날짜를 화면 상단에 표시하는 함수입니다.
function renderSelectedDate() {
  selectedDateText.textContent = formatDisplayDate(selectedDate);
}

// 중요도 값에 따라 화면에 표시할 텍스트, CSS 클래스를 반환하는 함수
function getImportanceInfo(importance) {
  if (importance === "very-important") {
    return {
      label: "매우중요",
      className: "very-important",
    };
  }

  if (importance === "important") {
    return {
      label: "중요",
      className: "important",
    };
  }

  return {
    label: "별로 안중요",
    className: "not-important",
  };
}

// 선택된 날짜에 해당하는 Todo만 반환하는 함수입니다.
function getTodosBySelectedDate() {
  const selectedDateKey = formatDateKey(selectedDate);

  return todos.filter((todo) => todo.date === selectedDateKey);
}

// 선택된 날짜와 현재 필터 상태를 모두 만족하는 Todo만 반환하는 함수입니다.
function getFilteredTodos() {
  const todosByDate = getTodosBySelectedDate();

  if (currentFilter === "active") {
    return todosByDate.filter((todo) => !todo.isCompleted);
  }

  if (currentFilter === "completed") {
    return todosByDate.filter((todo) => todo.isCompleted);
  }

  return todosByDate;
}

// Todo를 화면에 다시 그리는 함수입니다.
function renderTodos() {
  // 기존 목록을 비우고 선택된 날짜와 필터 상태에 맞게 다시 생성합니다.
  todoList.innerHTML = "";

  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    const emptyText = document.createElement("p");
    emptyText.className = "empty-text";
    emptyText.textContent = "해당 날짜에 표시할 Todo가 없습니다.";

    todoList.appendChild(emptyText);
    return;
  }

  filteredTodos.forEach((todo) => {
    const todoItem = document.createElement("li");
    todoItem.className = "todo-item";

    const todoContent = document.createElement("div");
    todoContent.className = "todo-content";

    const todoHeader = document.createElement("div");
    todoHeader.className = "todo-header";

    // 기존 로컬스토리지 데이터에 importance가 없을 수 있으므로 기본값을 적용합니다.
    const importanceInfo = getImportanceInfo(todo.importance || "not-important");

    const importanceTag = document.createElement("span");
    importanceTag.className = `importance-tag ${importanceInfo.className}`;
    importanceTag.textContent = importanceInfo.label;

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = todo.text;

    // 완료된 Todo라면 취소선 스타일을 적용합니다.
    if (todo.isCompleted) {
      todoText.classList.add("completed");
    }

    todoHeader.appendChild(importanceTag);
    todoContent.append(todoHeader, todoText);

    const todoActions = document.createElement("div");
    todoActions.className = "todo-actions";

    const editButton = document.createElement("button");
    editButton.className = "action-button edit-button";
    editButton.textContent = "수정";
    editButton.addEventListener("click", () => editTodo(todo.id));

    const completeButton = document.createElement("button");
    completeButton.className = "action-button complete-button";
    completeButton.textContent = todo.isCompleted ? "취소" : "완료";
    completeButton.addEventListener("click", () => toggleTodoComplete(todo.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "action-button delete-button";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    todoActions.append(editButton, completeButton, deleteButton);
    todoItem.append(todoContent, todoActions);
    todoList.appendChild(todoItem);
  });
}

// 안내 메시지를 표시하는 함수입니다.
function showMessage(message) {
  messageText.textContent = message;
}

// Todo를 추가하는 함수입니다.
function addTodo() {
  const todoText = todoInput.value.trim();
  const selectedImportance = importanceSelect.value;

  // 입력값이 비어있으면 Todo를 생성하지 않습니다.
  if (todoText === "") {
    showMessage("할 일을 입력해주세요.");
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: todoText,
    isCompleted: false,
    // Todo 생성 시 현재 선택된 날짜를 함께 저장합니다.
    date: formatDateKey(selectedDate),
    // Todo 생성 시 선택한 중요도를 함께 저장합니다.
    importance: selectedImportance,
  };

  todos.push(newTodo);

  // Todo를 추가한 뒤 로컬스토리지에 저장합니다.
  saveTodosToLocalStorage();

  // 입력창, 중요도 선택값, 안내 메시지를 초기화합니다.
  todoInput.value = "";
  importanceSelect.value = "very-important";
  showMessage("");

  renderTodos();
}

// Todo 내용을 수정하는 함수입니다.
function editTodo(todoId) {
  const selectedTodo = todos.find((todo) => todo.id === todoId);

  if (!selectedTodo) {
    return;
  }

  const editedText = prompt("수정할 내용을 입력하세요.", selectedTodo.text);

  // 취소를 누른 경우에는 수정하지 않습니다.
  if (editedText === null) {
    return;
  }

  const trimmedText = editedText.trim();

  // 수정값이 비어있으면 기존 Todo를 유지합니다.
  if (trimmedText === "") {
    showMessage("수정할 내용을 입력해주세요.");
    return;
  }

  selectedTodo.text = trimmedText;

  // Todo를 수정한 뒤 로컬스토리지에 저장합니다.
  saveTodosToLocalStorage();

  showMessage("");
  renderTodos();
}

// Todo 완료 상태를 변경하는 함수입니다.
function toggleTodoComplete(todoId) {
  todos = todos.map((todo) => {
    if (todo.id === todoId) {
      return {
        ...todo,
        isCompleted: !todo.isCompleted,
      };
    }

    return todo;
  });

  // Todo 완료 상태를 변경한 뒤 로컬스토리지에 저장합니다.
  saveTodosToLocalStorage();

  showMessage("");
  renderTodos();
}

// Todo를 삭제하는 함수입니다.
function deleteTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);

  // Todo를 삭제한 뒤 로컬스토리지에 저장합니다.
  saveTodosToLocalStorage();

  showMessage("");
  renderTodos();
}

// 선택된 필터 탭의 스타일을 갱신하는 함수입니다.
function updateFilterTabStyle() {
  filterTabs.forEach((tab) => {
    const filterType = tab.dataset.filter;

    if (filterType === currentFilter) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
}

// 필터 탭 클릭 시 현재 필터 상태를 변경하는 함수입니다.
function changeTodoFilter(filterType) {
  currentFilter = filterType;

  updateFilterTabStyle();
  renderTodos();
}

// 날짜를 이동하는 함수입니다.
// amount가 -1이면 이전 날짜, 1이면 다음 날짜로 이동합니다.
function moveSelectedDate(amount) {
  selectedDate.setDate(selectedDate.getDate() + amount);

  showMessage("");
  renderSelectedDate();
  renderTodos();
}

// 추가 버튼 클릭 시 Todo를 추가합니다.
addTodoButton.addEventListener("click", addTodo);

// Enter 키로도 Todo를 추가할 수 있게 합니다.
todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});

// 각 필터 탭에 클릭 이벤트를 등록합니다.
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filterType = tab.dataset.filter;
    changeTodoFilter(filterType);
  });
});

// 이전 버튼 클릭 시 하루 전 날짜로 이동합니다.
previousDateButton.addEventListener("click", () => {
  moveSelectedDate(-1);
});

// 다음 버튼 클릭 시 하루 뒤 날짜로 이동합니다.
nextDateButton.addEventListener("click", () => {
  moveSelectedDate(1);
});

// 앱이 처음 실행될 때 오늘 날짜와 Todo 목록을 화면에 표시합니다.
// 이때 Todo 목록은 로컬스토리지에서 불러온 데이터를 기준으로 복원됩니다.
renderSelectedDate();
renderTodos();