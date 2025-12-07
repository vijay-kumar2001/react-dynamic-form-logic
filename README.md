
---

# 🚀 Advanced React Form Handling (Fully Controlled + Live Validation)

This project is a **React form built from scratch** using only React state and custom validation logic — no external form libraries.

It demonstrates strong understanding of **controlled components**, **dynamic validation structures**, and **real-world form management patterns**.

---

## 🔗 Live Links

[![Vercel](https://img.shields.io/badge/Vercel_Live-000?style=for-the-badge\&logo=vercel\&logoColor=white)](https://react-dynamic-form-logic.vercel.app/)

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?style=for-the-badge\&logo=github)](https://vijay-kumar2001.github.io/react-dynamic-form-logic/)

[![GitHub Repo](https://img.shields.io/badge/Repository_Code-000?style=for-the-badge\&logo=github)](https://github.com/vijay-kumar2001/react-dynamic-form-logic)

---

## ✨ Features

* Fully controlled form inputs
* Real-time field validation
* Submit disabled until the form becomes valid
* Custom checkbox group logic
* Radio + dropdown validation
* Confirm Password auto re-check on Password updates
* Clean, scalable validation structure

---

## 📸 Screenshots

### 🔹 Full Form UI

![Form UI](https://github.com/vijay-kumar2001/react-dynamic-form-logic/blob/main/src/assets/ss/raw%20page%20without%20input.png)

### 🔹 Live Validation

![Validation](https://github.com/vijay-kumar2001/react-dynamic-form-logic/blob/main/src/assets/ss/form%20fields%20live%20validation.png)

### 🔹 Live Form Data Tracking

![Live Data](https://github.com/vijay-kumar2001/react-dynamic-form-logic/blob/main/src/assets/ss/form%20data%20live%20preview%20at%20different%20screen.png)

### 🔹 Submitted Payload Snapshot

![Submitted Data](https://github.com/vijay-kumar2001/react-dynamic-form-logic/blob/main/src/assets/ss/form%20data%20snapshot%20printed%20(which%20will%20be%20sent%20to%20api).png)

---

## 🎯 Demo Sections (For Learning Purposes)

The project includes two extra sections to help understand React form handling:

* **Live Form Data** — shows current form state
* **Submitted Data Snapshot** — shows final API-ready payload

> These are **for demonstration and learning only**.
> They are not part of a production UI.

---

## 🧠 Validation Rules

### ✔ Name

* Required
* Min 2 characters
* Only alphabets & spaces

### ✔ Age

* Required
* Valid integer
* Range: 1–120

### ✔ Email

* Required
* Must be in `a@b.com` format

### ✔ Password

* Required
* Min 8 characters
* Includes uppercase, lowercase, digit, special character

### ✔ Confirm Password

* Required
* Must match password
* Auto re-validates on password change

### ✔ Skills (Checkbox Group)

* At least one must be selected

### ✔ Gender

* Required

### ✔ State

* Required

---

## 📂 Project Structure

```
react-dynamic-form-logic/
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   └── FormHandling.jsx
│   │
│   ├── assets/
│   │   └── ss/
│   │       ├── raw page without input.png
│   │       ├── form fields live validation.png
│   │       ├── form data live preview at different screen.png
│   │       └── form data snapshot printed (will be sent to api).png
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── package.json
└── README.md
```

---

## 📘 What I Learned

* Controlled components in React
* Building custom validation logic
* Handling checkbox arrays correctly
* Creating dependent validations (password + confirm password)
* Preventing form submission until fully valid
* Deploying React apps on **GitHub Pages** and **Vercel**
* Structuring clean, reusable component logic

---

## 🧑‍💻 Author

**Vijay Kumar**
Frontend Developer • React Enthusiast

---

## ⭐ Support

If you find this helpful, please consider giving the repo a **star** ⭐

---

