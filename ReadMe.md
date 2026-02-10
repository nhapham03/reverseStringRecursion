# Recursive String Reversal (JavaScript)

## 📌 Overview

This project implements a **string reversal function using recursion** in JavaScript.  
The goal is to demonstrate understanding of fundamental computer science concepts, including recursion, base cases, call stacks, and algorithm analysis.

This solution was developed as part of a technical interview assignment for **TextWise Solutions**.

---

## 🧠 Problem Statement

Implement a function that reverses a string **using recursion only** (no loops or built-in reverse methods).

---

## 💡 Approach

The solution uses recursion by breaking the problem into smaller subproblems:

1. **Base Case**
   - If the string is empty or has only one character, return it as-is.
2. **Recursive Case**
   - Remove the first character
   - Recursively reverse the remaining substring
   - Append the removed character to the end

This approach mirrors how recursion naturally solves problems by reducing them until a simple case is reached.

Diagram Video: https://youtu.be/43EVv1l_yC4
