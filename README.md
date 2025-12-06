# 🚀 Advanced React Form Handling (Fully Controlled + Live Validation)

This project is a **React form built completely from scratch** using only React state and custom validation logic — no external form libraries.

It demonstrates strong understanding of **controlled components**, complex **validation flows**, and clean **state management patterns** used in real-world React applications.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-000?style=for-the-badge&logo=vercel&logoColor=white)](https://yourusername.github.io/your-repo-name)

[![GitHub Repo](https://img.shields.io/badge/Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername/your-repo-name)


---

## ✨ Features

- Fully controlled form inputs  
- Real-time validation for all fields  
- Auto-disable submit until form is fully valid  
- Custom logic for checkbox groups, radio inputs, and select dropdown  
- Confirm Password re-validation on Password change  
- Clean and scalable validation architecture  

---

## 📸 Screenshots

Screenshots included in the repo demonstrate:

## 📸 Screenshots

### 🔹 Full Form UI
![Form UI](src\assets\ss\raw page without input.png)

### 🔹 Live Validation
![Validation](src\assets\ss\form fields live validation.png)

### 🔹 Live Form Data Tracking
![Live Data](src\assets\ss\form data live preview at different screen.png)

### 🔹 Submitted Payload Snapshot
![Submitted Data](src\assets\ss\form data snapshot printed (which will be sent to api).png)

---

## 🎯 Demo Sections (For Learning Purposes)

This project includes two additional UI sections:

- **Live Form Data** (shows continuously updated form state)
- **Submitted Data Snapshot** (shows the exact payload that would be sent to an API)

> 📝 **Note:**  
> These sections are intentionally added to *demonstrate* controlled components and form state handling.  
> They are **not part of the final production UI**, but included for clarity, debugging, and showcasing React data flow concepts.

This shows employers/peers that:
- you understand how to track form state live  
- you know how a final payload is prepared before API submission  
- you can debug forms effectively  

---

## 🧠 Validation Rules

### **Name**
- Required  
- Min 2 characters  
- Only alphabets + spaces  

### **Age**
- Required  
- Must be numeric  
- Must be integer  
- Must be between 1–120  

### **Email**
- Required  
- Must match correct email format (`something@domain.com`)

### **Password**
- Required  
- ≥8 characters  
- One uppercase, one lowercase, one number, one special character  

### **Confirm Password**
- Required  
- Must match password  
- Also dynamically re-validates when password changes  

### **Skills (Checkbox Group)**
- At least one skill required  
- Stored as an array  
- Handles async checkbox updates correctly  

### **Gender**
- Required  

### **State**
- Required  

---

## 📂 Project Structure

react-dynamic-form-logic/
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   └── FormHandling.jsx       # Main form component with validation logic
│   │
│   ├── assets/
│   │   └── ss/                    # Screenshots used in README
│   │       ├── raw page without input.png
│   │       ├── form fields live validation.png
│   │       ├── form data live preview at different screen.png
│   │       └── form data snapshot printed (which will be sent to api).png
│   │
│   ├── App.jsx                    # Renders the form component
│   ├── main.jsx                   # React entry file
│   └── App.css / index.css        # Basic styling files
│
├── package.json
└── README.md

---

## 🧩 Concepts Demonstrated

- React controlled components  
- Custom validation engine  
- Handling checkbox arrays  
- Syncing related fields (password + confirm password)  
- Live form state monitoring  
- Dynamic error rendering  
- Preventing submission until valid  

---

## 🧑‍💻 Author

**Vijay Kumar**  
Frontend Developer • React Learner • Problem Solver  

---

## ⭐ Support

If you find this useful, please give the repository a **star** ⭐  
