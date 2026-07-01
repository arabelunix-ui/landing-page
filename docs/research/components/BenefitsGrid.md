# Key Benefits Grid

## INTERACTION MODEL
hover-driven card highlight + corner border glow

## DOM Structure
- `<section class="py-24 px-6 max-w-7xl mx-auto">`
  - Bento Grid of 3 Core Benefit Cards (`grid grid-cols-1 md:grid-cols-3 gap-6`):
    - Benefit 01:
      - Number badge: `01`
      - Title: "Maximum Automated Throughput"
      - Description: "Eliminate gate queues and reduce turn times by up to 50% with AI computer vision check-in and automated dock assignment."
    - Benefit 02:
      - Number badge: `02`
      - Title: "Zero Blind Spots & Real-Time Inventory"
      - Description: "Every trailer, container, and chassis tracked to exact GPS and bay coordinates with 99.9% audit accuracy."
    - Benefit 03:
      - Number badge: `03`
      - Title: "Predictive Flow & Labor Optimization"
      - Description: "AI dispatches hostlers dynamically based on real-time warehouse door readiness and carrier ETAs."

## Computed CSS
- Cards: `background: #111614`, `border: 1px solid #1F2925`, `border-radius: 1rem`
- Hover state: border color changes to `#D4FF00` with subtle box-shadow `0 0 25px rgba(212, 255, 0, 0.08)`
