## Drag and Drop Inventory System

### Description
This project implements a **drag and drop inventory management system** using **JavaScript**. Users can move items between two boxes (Left and Right) while managing stock quantities dynamically.

---

### ⚙️ Features
- Drag and drop images between containers.
- Real-time stock quantity updates.
- Automatic hiding of items when stock reaches zero.
- Ability to restore items when moved back to the original container.
- Clone items when moving from right to left.
- Maintain stock count using HTML dataset attributes.

---

### 🧠 How It Works

#### Drag Event
- The system captures the dragged image using the `dragstart` event.
- Stores references to:
  - The dragged item
  - The source container

---

#### Drop Logic
- If item is moved from **Right → Left**:
  - Clone the item.
  - Decrease stock count.
  - Hide item when stock = 0.

- If item is moved from **Left → Right**:
  - Restore stock count.
  - Show hidden items again.
  - Remove item from the destination container.

---

### 💻 Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla JS)

---

### 🚀 Usage
1. Open the project in a browser.
2. Drag items between the left and right boxes.
3. Observe real-time stock updates.

---

### 📌 Code Concept
The project uses:
- `dragstart`
- `dragover`
- `drop`
- DOM manipulation
- Dataset attributes for stock tracking

---

### 👨‍💻 Author
Ahmed Rezk
