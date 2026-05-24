# 📝 React Redux To-Do List

A productivity application built to practice centralized global state management using **React Redux** and **Redux Toolkit**.

## ✨ Features
* **Global Store:** State managed globally using Redux slices instead of localized props.
* **Full CRUD Operations:** Actions implemented for adding, toggling completion, and deleting tasks.
* **Persistent Cache:** Integrated with browser `localStorage` to keep data intact on page refresh.

## 🛠️ Tech Stack & Concepts
* **Redux Toolkit:** Used `configureStore` for central management and `createSlice` for actions/reducers.
* **Hooks:** Implemented `useSelector` to read global data and `useDispatch` to trigger changes.
* **Immutability:** Managed state updates safely using clean array handlers (`.filter()`, `.find()`).