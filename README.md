# Student Record System

**Live Demo:** https://olayinka-olaniran.github.io/Assessment_Project_4/
**Repository:** https://github.com/Olayinka-Olaniran/Assessment_Project_4

A tabbed student records manager: record scores across five subjects, search records, and generate a per-student report card.

## Overview

This project (Weekly Assessment 4) is built around two tabs — **Student Records** and **Student Reports**. The records tab is an editable table where each row captures a student's name, age, and scores in English, Maths, Physics, Chemistry, and Biology, with total and average computed automatically. The reports tab lets you pick a recorded student from a dropdown and generate a standalone report card view.

## Features

- Editable records table with add, update, and clear actions
- Automatic total and average score calculation per student
- Live search/filter by student name
- Tabbed navigation between Records and Reports views
- Input hardening: score fields are clamped to 0–100 (age field uses its own 1–200 range), and keys like `e`, `E`, `+`, `-` are blocked on number inputs to stop invalid entries (e.g. scientific notation, leading zeros treated as valid numbers)
- Character-limited, overflow-safe name input
- Generated report card rendered in its own bordered panel with a close control

## Tech Stack

- HTML5 (semantic `<search>` element, `<table>`)
- CSS3
- Vanilla JavaScript (DOM manipulation, input validation, dynamic table rendering)

## Project Structure

```
Assessment_Project_4/
├── index.html               # Tabs, records table, report card panel
├── WeeklyAssessment4.js      # Record CRUD, search, validation, report generation
└── WeeklyAssessment4.css     # Register/ledger-inspired styling
```

## How to Run

```bash
# Option 1: open directly
open index.html

# Option 2: serve locally
npx serve .
```

Add a student under **Student Records**, then switch to **Student Reports** to generate their report card.
