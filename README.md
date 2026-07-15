# ⚔️ DevLife RPG

> **Learn Web Development Like a Game.**  
> DevLife RPG is an interactive, browser-based role-playing game that teaches frontend development (HTML, CSS, JavaScript). Instead of watching static tutorials, players write real code to defeat bosses, earn XP, unlock new regions, and buy upgrades in a fully gamified learning environment.

---

## 🚀 Features

*   **Interactive Coding Arena:** A custom-built, in-browser IDE with live code execution and output rendering using `iframe` sandboxing.
*   **Smart DOM Validation:** Code isn't just string-matched. The engine parses the live DOM output to verify if the player successfully created the required structural or styling elements.
*   **RPG Mechanics:** Features a complete game loop including XP progression, level-ups, health bars, and an in-game economy (Coins).
*   **Dynamic Item Shop:** Players can purchase consumable items (Syntax Potions for hints), permanent stat-boosting equipment, and dynamic CSS themes (Cyberpunk, Retro Terminal, etc.) that instantly re-skin the entire application.
*   **State Persistence:** Game progress, unlocked worlds, and inventory are automatically serialized and saved to the browser's `localStorage`.
*   **Modern UI/UX:** Built with Glassmorphism aesthetics, custom CSS keyframe combat animations, and an animated toast notification engine.

---

## 🛠️ Tech Stack

This project was built entirely from scratch without the use of external frameworks or libraries to demonstrate a deep understanding of core web technologies.

*   **Frontend Structure:** HTML5
*   **Styling & Animations:** CSS3 (CSS Variables, Flexbox, CSS Grid, Keyframe Animations, Glassmorphism)
*   **Game Engine & Logic:** Vanilla JavaScript (ES6+ Classes, Object-Oriented Programming, DOM Manipulation)
*   **Data Persistence:** Web Storage API (`localStorage`)

---

## 🗺️ The World Map

Players progress through different technical kingdoms, each with escalating difficulty:
1.  **🌱 HTML Kingdom:** Master the structure of the web, semantic tags, and forms to defeat *The Broken Document*.
2.  **🎨 CSS Forest:** Navigate grids, flexbox, and responsive design to conquer *The Chaos Designer*.
3.  **⚡ JavaScript City:** Learn variables, loops, arrays, and DOM manipulation to shut down *The Infinite Loop*.

---

## 💻 Installation & Usage

Because DevLife RPG runs entirely client-side, setup is instantaneous. No local server, backend, or package manager is required for Version 1.0.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/SagnicBhattacharyya/DevLife-RPG.git](https://github.com/SagnicBhattacharyya/DevLife-RPG.git)
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd DevLife-RPG
    ```
3.  **Run the game:**
    Simply double-click the `index.html` file to open it in any modern web browser.

---

## 🧠 Architecture Overview

The codebase is highly modular, separating the game state from the user interface and the curriculum data.

*   `Player Class`: Acts as the central state manager handling XP logic, leveling algorithms, inventory arrays, and data serialization.
*   `Challenge Dictionary`: A JSON-style object storing level data, hints, boss stats, and the custom `validator()` functions, allowing for rapid curriculum expansion without altering the core game engine.
*   `UI/Navigation Engine`: Handles the dynamic routing (hiding/showing HTML sections) to simulate a multi-page application (SPA) while strictly enforcing level-gating logic.

---

## 🔮 Future Roadmap

*   [ ] **Curriculum Expansion:** Add 50+ new coding challenges covering advanced topics like APIs and Async programming.
*   [ ] **Full-Stack Integration:** Migrate from `localStorage` to a Spring Boot (Kotlin) backend with a PostgreSQL database to support cross-device cloud saving.
*   [ ] **Global Leaderboards:** Track the top 100 players by XP.
*   [ ] **Mobile Responsiveness:** Refine CSS media queries for seamless coding on tablet interfaces.

---

## 👨‍💻 Author

**Sagnic Bhattacharyya**  
*B.Tech in Computer Science (Class of 2027) | Hooghly Engineering and Technology College*

*   **GitHub:** [@SagnicBhattacharyya](https://github.com/SagnicBhattacharyya)
*   **LinkedIn:** [Sagnic Bhattacharyya](https://linkedin.com/in/sagnicbhattacharyya)

---
*If you find this project interesting or helpful, consider giving it a ⭐ on GitHub!*
