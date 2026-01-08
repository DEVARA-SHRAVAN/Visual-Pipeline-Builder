# VectorShift – Visual Pipeline Builder  
**Frontend Technical Assessment**

## Overview

This project is a frontend technical assessment inspired by **VectorShift’s no-code AI workflow platform**.  
It implements a **visual, node-based pipeline builder** that allows users to create workflows using drag-and-drop nodes, validate them on the frontend, and submit them to a backend for DAG validation.

The primary focus of this implementation is **clean architecture, reusability, user experience, and real-world product behavior**.

---

## ✨ Key Features

### 🔹 Node-Based Workflow Builder
- Drag-and-drop canvas built using **React Flow**
- Supports multiple node types:
  - Input
  - Text
  - Transform
  - Output
  - LLM (extensible)

---

### 🔹 Node Abstraction
- Shared base node wrapper for consistent UI and behavior
- Easily extensible to add new node types
- Demonstrates scalable and maintainable component design

---

### 🔹 Dynamic Text Node
- Auto-resizing text area
- Variable parsing using `{{variable}}` syntax
- Dynamic handle creation based on detected variables

---

### 🔹 Frontend Pipeline Validation *(Added Feature)*
- Validates pipeline structure **before backend submission**
- Prevents invalid workflows such as:
  - Missing Output node
  - Incorrect pipeline structure
- Provides instant user feedback via toast messages

---

### 🔹 Save & Load Pipelines *(Added Feature)*
- Pipelines can be saved and restored
- Implemented using **Zustand + localStorage**
- Ensures users don’t lose work on page refresh

---

### 🔹 Backend Integration
- Pipeline data sent to a **FastAPI backend**
- Backend validates:
  - Node count
  - Edge count
  - DAG correctness
- Results displayed in a user-friendly dialog

---



### Design Highlights
- **Zustand** for lightweight global state management
- Clear separation of concerns
- Reusable validation utilities
- Persisted pipeline state for better UX

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Flow
- Zustand (with persist middleware)
- Tailwind CSS
- shadcn/ui
- JavaScript (ES6+)

### Backend
- FastAPI
- Uvicorn

---

## ▶️ Getting Started (Local Setup)

### Prerequisites
- Node.js 18+
- Python 3.8+
- npm
- pip

---

### Frontend Setup
<!-- 
```bash
cd frontend
npm install
npm start -->
