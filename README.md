# Vanilla JS Kanban Board

A lightweight, performant Drag-and-Drop Kanban board built entirely with Vanilla JavaScript, HTML5, and CSS3. Designed to demonstrate advanced DOM manipulation, event delegation, and persistent state management without relying on external frameworks.

## Architecture & Data Flow

State is maintained via a centralized array of task objects and synchronized with the DOM and LocalStorage. The application utilizes the native HTML5 Drag and Drop API (`dragstart`, `dragover`, `drop`) to calculate bounding client rectangles and determine drop zones in real-time.

## Features

* **Native Drag and Drop:** Implements HTML5 API for smooth, native-feeling interactions.
* **Persistent Storage:** Tasks and their column states are automatically saved to browser LocalStorage.
* **Dynamic DOM Rendering:** Efficiently builds and updates the DOM based on state changes.
* **Position Calculation:** Uses `getBoundingClientRect()` to calculate exactly where a card should be dropped relative to other siblings.
* **Zero Dependencies:** Built entirely from scratch to showcase foundational frontend engineering skills.

## Visuals

### Board Overview
![Full view of the Todo, In Progress, and Done columns](./board.png)

### Drag State Interaction
![Visual state of a card mid-drag, highlighting the drop zone opacity change](./drag.png)

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, `draggable="true"` attributes. |
| **CSS3** | Flexbox layout, CSS variables, interactive state styling (`:hover`, `:active`). |
| **JavaScript (ES6+)** | DOM manipulation, Drag & Drop Event Listeners, LocalStorage API, Array iterators. |

## Local Setup

1.  Clone the repository:
    ```bash
    git clone https://github.com/vigneshpraveen-official/kanban-board.git
    ```
2.  Navigate to the directory:
    ```bash
    cd kanban-board
    ```
3.  Open `index.html` directly in any modern browser. No build steps or local servers are strictly required.

## Technical Highlights for Reviewers

* **State-to-DOM Sync:** Rather than re-rendering the entire board on every drag movement, the DOM updates natively during the drag, and the JS state is synced specifically on the `drop` event to optimize performance.
* **Hit Detection:** The `insertAboveTask` function maps cursor Y-coordinates against the bounding rects of sibling elements to determine the precise insertion point within a column.