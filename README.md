# 💧 Water Tank Problem – Trapping Rain Water (Frontend)

This project solves the classic **Water Tank / Trapping Rain Water** problem and visualizes the result using **SVG** with **Vanilla JavaScript, HTML, and CSS**.


---

## 📌 Problem Statement

Given an array of non-negative integers where each value represents the height of a block, calculate the total units of water that can be trapped between the blocks after rainfall.


---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**
- **SVG** (for visualization)

No external libraries or frameworks are used.

---

## 🧠 Algorithm Used

This solution uses the **Two-Pointer Technique**:

- Maintain two pointers (`left` and `right`)
- Track the maximum height from both ends
- Water trapped at each index depends on the smaller of leftMax and rightMax
- Time Complexity: **O(n)**
- Space Complexity: **O(n)** (for visualization purposes)

---

## 🎨 Visualization

- Blocks are drawn as **gray rectangles**
- Trapped water is shown as **blue rectangles above blocks**
- SVG allows clean, scalable, and responsive rendering
- Total trapped water is displayed below the visualization

---




