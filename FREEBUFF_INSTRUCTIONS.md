# Free Buff — Build Instructions: OOP in C++ Notes Website

You are building a static educational website: **"OOP in C++ Notes"**.
A working sample page already exists at `unit-3/inheritance/index.html` — use it as the **template** for every topic page.

---

## 0. Tech Stack (fixed)

- Plain HTML + CSS + vanilla JS (no build step, no framework).
- Files: `css/styles.css`, `js/main.js` (already exist — reuse, do not rewrite).
- Diagrams: SVG files in `diagrams/unit-X/topic-slug.svg` + Mermaid.js (CDN) for UML/flow.
- Deploy target: any static host (Vercel/Netlify/GitHub Pages).

## 1. Folder Structure

```
index.html
css/styles.css
js/main.js
diagrams/
  unit-1/  ...  (8 svg)
  unit-2/  ...  (12 svg)
  unit-3/  ...  (12 svg + inheritance-uml.svg exists)
  unit-4/  ...  (7 svg)
  unit-5/  ...  (8 svg)
unit-1/index.html  (unit landing)
unit-1/<topic-slug>/index.html
...
```

Topic slug = lowercase, hyphenated topic name (e.g. `encapsulation`, `class-hierarchy`, `public-derivation`).

## 2. Page Template (copy from unit-3/inheritance/index.html)

Every topic page MUST contain, in this order:

1. Breadcrumb (Home › Unit X › Topic)
2. H1 Title
3. Meta row (badge, read time, diagram count, MCQ count)
4. Introduction (2–3 paragraphs)
5. Diagram (SVG `<img>` with alt text + caption) — at least 1
6. Definition box (`.box-highlight`)
7. Sub-topics with mini-diagrams (where applicable)
8. C++ code example (`.code-block` with copy button)
9. Real-world example
10. Advantages/Disadvantages (`.grid-2` cards) — when relevant
11. Important Questions (short + long)
12. MCQ Practice (5 questions, click-to-reveal)
13. Quick Revision (`.box-success`)
14. Previous/Next navigation

Also include: sticky sidebar with all units/topics (mark current active), right TOC with anchor links, Mermaid script at bottom if using a mermaid diagram.

## 3. Diagram Rules

- Format: SVG only. Max viewBox 800×500.
- Colors: primary `#2563eb`, accent `#f59e0b`, text grey `#6b7280`.
- Transparent background (works in dark/light).
- Each diagram: `alt` text SEO-friendly + caption.
- File path: `diagrams/unit-X/<slug>.svg`.
- Also use Mermaid.js for UML class diagrams and flowcharts (render client-side).

## 4. Diagram Map (Topic → Diagram)

### Unit 1 — Introduction (8 Lectures, 6 topics)
- 1.1 Introducing Object-Oriented Approach → Procedural (C) vs OOP (C++) comparison chart [Concept]
- 1.2 Relating to other paradigms (Functional, Data Decomposition) → Paradigm classification tree [Concept]
- 1.3 Basic Concepts: Class, Object, Abstraction, Encapsulation, Inheritance, Polymorphism → 6 Pillars of OOP (icon diagram) [Concept]
- 1.4 Review of C → C Program Execution Flow (Compiler, Linker, Executable) [Flow]
- 1.5 Difference between C and C++ → Feature comparison table [Concept]
- 1.6 C++ Basics: cin, cout, new, delete, Operators → Stream flow (cin/cout) + Stack vs Heap (new/delete) [Flow/Memory Map]

### Unit 2 — Classes and Objects (8 Lectures, 9 topics)
- 2.1 Encapsulation & Information hiding → Data hiding capsule (private data + public methods) [Concept]
- 2.2 Abstract Data Types (ADT) → ADT Interface vs Implementation block [Concept]
- 2.3 Object & classes, Attributes, Methods → Class blueprint → object instances [Concept]
- 2.4 C++ class declaration → Class syntax anatomy (labeled) [Concept]
- 2.5 State, identity and behavior of an object → Object triangle (State/Identity/Behavior) [Concept]
- 2.6 Constructors and destructors → Object lifecycle (Create → Use → Destroy) [Flow]
- 2.7 Instantiation of objects & Default parameter value → Memory layout with/without default args [Memory Map]
- 2.8 Object types, C++ garbage collection, Dynamic memory allocation → Heap allocation + destructor frees memory [Memory Map]
- 2.9 Meta class / Abstract classes → UML abstract class hierarchy (dotted pure virtual) [UML]

### Unit 3 — Inheritance and Polymorphism (8 Lectures, 7 topics)
- 3.1 Inheritance, Class hierarchy → UML base/derived arrows (parent-child tree) [UML] (DONE: inheritance-uml.svg)
- 3.2 Derivation: public, private & protected → Access modifiers matrix table [Concept]
- 3.3 Aggregation, composition vs classification hierarchies → UML: Composition ◆, Aggregation ◇, Inheritance △ [UML]
- 3.4 Polymorphism & Categorization of polymorphism techniques → Polymorphism tree (Compile-time vs Run-time) [Concept]
- 3.5 Method polymorphism, Polymorphism by parameter → Function overloading flowchart [Flow]
- 3.6 Operator overloading → Operator overloading map (+ for int/string/object) [Concept]
- 3.7 Parametric Polymorphism → Template instantiation (generic T → int/float) [Concept]

### Unit 4 — Generic Programming (8 Lectures, 7 topics)
- 4.1 Introduction to Generic Programming → Generic vs Specific code comparison [Concept]
- 4.2 Class Templates → Stack<T> → Stack<int>, Stack<char> [Concept]
- 4.3 Class templates with multiple parameters → Pair<T1,T2> (e.g. Pair<int,string>) [Concept]
- 4.4 Template function → Function template flow (compiler generates per type) [Flow]
- 4.5 Function template with multiple parameters → Multi-param function call mapping [Flow]
- 4.6 Overloading of Template functions → Overload resolution [Flow]
- 4.7 Standard Template Library (STL) → STL architecture (Containers/Algorithms/Iterators 3-circle) [Concept]

### Unit 5 — Streams, Files and Exception Handling (8 Lectures, 6 topics)
- 5.1 Overview of Stream Class Hierarchy, Streams classes → C++ I/O stream hierarchy UML (ios → istream/ostream → ifstream/ofstream) [UML]
- 5.2 Stream Errors → Stream state machine (goodbit, eofbit, failbit, badbit) [Flow]
- 5.3 Disk File I/O with streams → File I/O flow (Program ↔ ofstream/ifstream ↔ Disk) [Flow]
- 5.4 File pointers → File pointer movement (seekg/seekp) [Memory Map]
- 5.5 Exception handling mechanism, Multiple catch statements → Try-catch flowchart [Flow]
- 5.6 Error handling in file I/O with member function → File error checking decision tree (fail/eof/bad/good) [Flow]

## 5. SEO Requirements (per page)

- Unique `<title>` (≤60 chars) and `<meta description>` (≤155 chars).
- URL: `/unit-X/<slug>/`.
- Schema.org `LearningResource` (+ `FAQPage` where Q&A present).
- OG tags for social sharing.
- Image alt text with keywords.

## 6. Content Quality Rules

- Accurate C++ content (standard C++17 unless noted).
- Code examples must compile (mentally verify).
- MCQs: 5 per page, 4 options, one correct, click-to-reveal answer with explanation.
- Quick Revision: 4–6 bullets.
- Important Questions: 4 short + 3 long.

## 7. How to Build (per topic)

1. Create `diagrams/unit-X/<slug>.svg` (hand-coded SVG following design rules).
2. Create `unit-X/<slug>/index.html` from template.
3. Fill content, code, MCQs.
4. Update unit landing page `unit-X/index.html` to link the new topic.
5. Update sidebar active state on that page.

## 8. Definition of Done (per topic)

- [ ] Page renders without console errors.
- [ ] SVG loads and has alt text + caption.
- [ ] Dark/light toggle works.
- [ ] MCQ click-to-reveal works.
- [ ] Copy button works.
- [ ] Mobile responsive (sidebar collapses).
- [ ] Prev/Next links point to real pages (or `#` if not built yet).

## 8.5 Branding Assets

- Logo & hero banner live in `assets/images/` (`logo.jpg`, `hero-banner.jpg`).
- Reuse them in headers/hero sections; do not regenerate.

## 9.5 Lab Section (NBC351) — New

### 9.5.1 Folder Structure (add)
```
lab/index.html                  (landing: 20 program cards)
lab/program-01/index.html       (sample done: Functions)
lab/program-02/index.html ... lab/program-20/index.html
```
Program slug: `program-NN` (zero-padded two digits). Each lab page links prev/next program.

### 9.5.2 Lab Page Template (copy from lab/program-01/index.html)
Every lab program page MUST contain, in this order:
1. Breadcrumb (Home › Lab › Program N)
2. H1 Title ("Lab P<N> — <program statement>")
3. Meta row (badge NBC351 · Program N, read time, MCQ count)
4. Aim box (`.box-highlight`)
5. Theory (1–2 paragraphs)
6. C++ Program (`.code-block` with copy button)
7. Expected Output (`.code-block`)
8. Explanation (bullet list)
9. Viva / Important Questions (short + long)
10. MCQ Practice (5 questions)
11. Quick Revision (`.box-success`)
12. Previous/Next navigation (Program N-1 / Program N+1, last → Lab Index)

Also include: sidebar with all 20 programs (mark current active), right TOC.

### 9.5.3 NBC351 Program List (build these 20)
1. Write a program using functions.
2. Write a program using functions with default arguments.
3. Write a program to implement call by value, call by address, and call by reference.
4. Write a program to understand objects, member functions, and constructors.
5. Write a program using classes with primitive data members.
6. Write a program using classes with arrays as data members.
7. Write a program using classes with pointers as data members.
8. Write a program using classes with constant data members.
9. Write a program using classes with static member functions.
10. Write a program to demonstrate compile-time polymorphism.
11. Write a program to demonstrate operator overloading.
12. Write a program to demonstrate function overloading.
13. Write a program to demonstrate run-time polymorphism.
14. Write a program to implement inheritance.
15. Write a program to demonstrate virtual functions.
16. Write a program using virtual base classes.
17. Write a program using templates.
18. Write a program for file handling.
19. Write a program to perform sequential file access.
20. Write a program to perform random file access.

### 9.5.4 Lab Content Quality Rules
- Code must compile (mentally verify, standard C++17).
- Output must match program.
- Viva: 4 short + 2 long questions.
- MCQs: 5 per program, 4 options, click-to-reveal.
- Quick Revision: 4–6 bullets.

## 8.6 Already Built (do not rebuild)

Topic pages already created (use as additional templates):
- `unit-1/oop-basics/index.html` (+ `diagrams/unit-1/oop-pillars.svg`)
- `unit-2/encapsulation/index.html` (+ `diagrams/unit-2/encapsulation.svg`)
- `unit-3/inheritance/index.html` (+ `diagrams/unit-3/inheritance-uml.svg`)
- `unit-3/polymorphism/index.html` (+ `diagrams/unit-3/polymorphism-tree.svg`)
- `unit-4/templates/index.html` (+ `diagrams/unit-4/templates.svg`)
- `unit-5/exception-handling/index.html` (+ `diagrams/unit-5/exception-flow.svg`)
- `lab/program-01/index.html`
- All unit landing pages (`unit-1..5/index.html`) and `lab/index.html`.

## 9. Notes

- Reuse `css/styles.css` and `js/main.js` — do not duplicate.
- Keep each SVG < 10KB.
- Prefer Mermaid for UML/flow; SVG for concept/memory diagrams.
- Match the sample page's tone and structure exactly for consistency.

## Update: additional pages built in this round
- Unit 1: paradigms, basic-concepts, review-c, c-vs-cpp, io-streams, dynamic-memory, operators (all 8 topics now built).
- Unit 3: derivation-modes, aggregation-composition, operator-overloading, parametric-polymorphism (all 6 topics now built).
- Unit landing pages updated to link built topics.

## Update: all theory topics now built
- Unit 2: all 12 topics built (encapsulation + 11 new).
- Unit 4: all 7 topics built (templates + 6 new).
- Unit 5: all 8 topics built (exception-handling + 7 new).
- All unit landing pages updated to link built topics.
- Remaining: lab programs 2-20 (spec in §9.5).

## Update: lab programs 2-20 built
- All 20 NBC351 lab programs now have pages under lab/program-NN/.
- lab/index.html and program-01 sidebar updated to link all programs.
- Prev/Next navigation wired across all programs.
