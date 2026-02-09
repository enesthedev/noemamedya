# NOEMA Creative & Content Section Implementation Plan

## 🎯 Objective
Implement the "NOEMA CREATIVE & CONTENT" section, showcasing the agency's core services and portfolio in a split layout (Services Text + Visual Collage).

## 🎨 Design Analysis

### 1. Layout Structure
- **Container**: Standard bootstrap container.
- **Header**:
  - Full-width (or centered wide) black rounded rectangle (pill shape).
  - Text: White, Bold, Uppercase, Sans-serif ("NOEMA CREATIVE&CONTENT").
- **Intro Text**:
  - Centered paragraph below the header.
  - Dark grey text, medium weight.
- **Main Content**:
  - **Two-Column Layout (Desktop):**
    - **Left Column (Text):** 4 Service items stacked vertically.
    - **Right Column (Visual):** Large collage image of magazine covers/reports.
  - **Single Column (Mobile):** Stacked (Header -> Intro -> Services -> Image).

### 2. Typography & Colors
- **Header Font**: `Gotham Black` or `Helvetica Neue`, Uppercase.
- **Service Titles**: `Gotham Bold`, Black color.
- **Service Descriptions**: `Gotham Book`, Dark Grey (`#333` or `#555`).
- **Accent**: Small red/orange square bullet point next to service titles (`var(--noema-accent)`).
- **Background**: Light Grey section background (`#f8f9fa` or similar) to differentiate from white sections suitable for the "card" effect if used, or plain white if consistent with the rest.

### 3. Service Items
- Each item consists of:
  - **Icon**: Left-aligned, vector style (line art).
  - **Content**:
    - **Title**: Bold with a red square bullet.
    - **Description**: Paragraph text.
- **Icons Needed** (Will use SVG placeholders or Bootstrap Icons initially):
  1.  **Tasarım & Yazılım**: Origami bird / Design tool.
  2.  **Kurumsal Dergi**: Laptop/News or Open Book.
  3.  **Rapor Üretimi**: Analytics Chart / Pie Chart.
  4.  **Fotoğraf & Prodüksiyon**: Camera.

### 4. Visual Assets
- **Collage Image**: A compilation of varied magazine covers (Opet, Celebi, etc.).
  - *Action*: Will set a placeholder `img` tag for `media/creative-collage.png` (User needs to provide this or we use a generic one).

## 🛠 Technical Implementation

### HTML Structure
```html
<section id="creative-content" class="noema-creative-section">
  <div class="container container-max-width">
    <!-- Header -->
    <div class="creative-header-wrapper">
      <div class="creative-header-pill">
        <h2>NOEMA CREATIVE&CONTENT</h2>
      </div>
      <p class="creative-intro">
        Kurumsal yayıncılık, rapor yapımı, fotoğraf&prodüksiyon...
      </p>
    </div>

    <!-- Content Grid -->
    <div class="row align-items-center">
      <!-- Services List -->
      <div class="col-lg-6">
        <div class="service-list">
          <!-- Service Item 1 -->
          <div class="service-item">
            <div class="service-icon">
              <!-- SVG Icon -->
            </div>
            <div class="service-content">
              <h3><span class="accent-dot"></span> Tasarım&Yazılım Hizmetleri</h3>
              <p>...</p>
            </div>
          </div>
          <!-- ... Item 2, 3, 4 ... -->
        </div>
      </div>

      <!-- Collage Image -->
      <div class="col-lg-6">
        <div class="creative-collage">
           <img src="media/creative-collage.png" alt="Creative Portfolio Collage">
        </div>
      </div>
    </div>
  </div>
</section>
```

### CSS Requirements (`styles/noema.css`)

- **`.creative-header-pill`**:
  - `background-color: var(--noema-black)`.
  - `color: var(--noema-white)`.
  - `border-radius: 50px`.
  - `padding: var(--spacing-sm) var(--spacing-lg)`.
  - `display: inline-block`.

- **`.service-item`**:
  - `display: flex`.
  - `margin-bottom: var(--spacing-md)`.
  - `gap: var(--spacing-sm)`.

- **`.accent-dot`**:
  - `width: 8px`, `height: 8px`.
  - `background-color: var(--noema-accent)`.
  - `display: inline-block`.
  - `margin-right: 8px`.

## 📋 Task List

1.  **Assets**:
    - Identify/Place collage image.
    - Select SVG icons.
2.  **HTML**:
    - Build structure in `index.html`.
3.  **CSS**:
    - Style header pill.
    - Style service list typography and spacing.
    - Responsive adjustments.
