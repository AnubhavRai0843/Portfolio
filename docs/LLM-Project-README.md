# Neuralverse — Interactive LLM Concepts Visualizer

An interactive, browser-based educational visualizer designed to make core concepts behind Large Language Models easier to understand through visual demonstrations.

> **Scope & Accuracy Note:** Neuralverse uses illustrative, deterministic client-side simulations for learning purposes. It is **not** a trained language model, operational chatbot, neural-network inference engine, or application connected to a live LLM API.

## Overview

Many foundational ideas behind Large Language Models—how text becomes discrete tokens, how embeddings encode semantic similarity, how attention heads connect tokens, and how sampling temperature affects next-token probabilities—are abstract when encountered only in formulas or static diagrams. Neuralverse turns those four concepts into interactive visual demonstrations inside a single-page web application.

## Features

1. **Tokenization**
   - Splits custom user-entered text into token-like subword pieces in real time.
   - Displays deterministic illustrative token IDs and color-coded token chips.
2. **Embeddings**
   - Renders an interactive 3D-projected semantic space on HTML5 Canvas.
   - Groups sample words across thematic clusters (*Animals*, *Royalty*, *Technology*, *Food*, *Nature*) and highlights nearest-neighbor relationships with similarity scores on click.
3. **Attention**
   - Visualizes token-to-token relationships across selectable attention-head views.
   - Displays both curved attention arcs and an attention weight matrix heatmap.
4. **Text Generation**
   - Displays illustrative next-token probability bars.
   - Includes a temperature slider (`0.2` to `2.0`), step/generate action, and reset controls.

## Technology Stack

- **HTML5** — semantic document structure and accessible form/canvas elements
- **CSS3** — responsive dark-theme layout, custom properties, and component styling
- **JavaScript (ES6+)** — tokenization logic, 3D projection math, nearest-neighbor calculation, and interactive controls
- **Canvas 2D API** — interactive galaxy hero, 3D scatter embeddings, attention arcs, and weight heatmaps

## Architecture

Neuralverse is a zero-dependency single-page application contained in `index.html`:

- **Presentation layer:** Semantic `<section>` blocks (`#tokens`, `#embed`, `#attn`, `#gen`) styled with CSS custom properties.
- **Rendering helpers:** Responsive HiDPI canvas sizing (`devicePixelRatio` capped at `2`) and `IntersectionObserver`-gated animation loops respecting `prefers-reduced-motion`.
- **Simulation modules:** Deterministic PRNG, rule-based subword tokenizer, 3D Euclidean nearest-neighbor projection for embeddings, pre-configured attention head matrices, and temperature-scaled softmax probability sampling.

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/AnubhavRai0843/LLM-Project.git
   cd LLM-Project
   ```
2. Open `index.html` directly in a browser, or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Limitations

- Uses illustrative, deterministic simulations rather than real model weights or neural inference.
- Tokenizer rules and embedding coordinates are simplified educational approximations rather than production BPE vocabularies or learned high-dimensional vectors.
- Does not connect to external LLM APIs or perform model training.
