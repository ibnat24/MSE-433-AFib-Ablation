# EP Lab Intelligence System
### MSE 433 — Applications of Management Engineering · Winter 2026
**WRHN Electrophysiology Lab · AFib Ablation Case**

---

## What this is

A React dashboard that combines three data sources — pre-procedure ultrasound measurements, live procedure timestamps, and audio activity patterns — to help the EP Lab analyze procedural efficiency and predict where delays are likely to occur.

Built for the Module 4 case study on AFib ablation (Pulse-Field Ablation / PFA) at Waterloo Regional Health Network.

---

## How to run it

You need Node.js installed. Then:

```bash
# 1. Clone the repo and go into the project folder
cd ep-lab

# 2. Install dependencies (first time only)
npm install
npm install recharts lucide-react

# 3. Start the dev server
npm run dev -- --host
```

Open the URL shown in the terminal (usually `http://localhost:5173`). If you're on GitHub Codespaces, click **"Open in Browser"** when the popup appears, or go to the **Ports** tab and click the globe icon next to port 5173.

---

## Project structure

```
ep-lab/
  src/
    App.jsx                  ← main app shell, navigation, state
    data.js                  ← all case data from the dataset (150 cases)
    utils.js                 ← risk score calculations, TSP prediction logic
    index.css                ← global styles and CSS variables
    components/
      IntakePanel.jsx        ← patient intake form (page 1)
      RiskPanel.jsx          ← risk assessment dashboard (page 2)
      LivePanel.jsx          ← live case monitor with real-time clock (page 3)
      AudioPanel.jsx         ← audio pattern analysis (page 4)
      HistoryPanel.jsx       ← historical case data and charts (page 5)
      ui.jsx                 ← shared UI components (Card, Pill, Metric, etc.)
```

---

## Pages

### 1. Patient intake
**File:** `IntakePanel.jsx`

Where the physician or nurse enters patient information before the procedure. Fields include:

- Patient demographics (name, age, DOB, MRN)
- Scheduling (time, assigned physician)
- Clinical profile (AFib type, prior ablation history, BMI)
- TEE ultrasound measurements: fossa ovalis thickness, septal angle, left atrial diameter

As you fill in the form, a **live risk preview panel** on the right updates in real time — showing the composite risk score and TSP difficulty prediction before you even submit. Required fields are marked with a red asterisk and validated on submit.

Once registered, the patient appears automatically in the Risk Assessment dropdown.

---

### 2. Risk assessment
**File:** `RiskPanel.jsx`

Shows the computed risk profile for any registered patient. Two main panels:

**Composite procedure risk (left)**
- Score from 0–100 based on anatomical and clinical factors
- Colour-coded: green (low) / amber (moderate) / red (high)
- Breakdown of each contributing factor with individual risk pills

**TSP difficulty prediction (right)**
- Predicts how difficult the transseptal puncture will be based on ultrasound inputs
- Three levels: Low (2–6 min), Medium (6–12 min), High (12–25+ min)
- Sliders let you adjust TEE measurements to explore different scenarios
- Recommendation text changes dynamically (e.g. "have RF needle ready", "schedule as first case")

At the bottom, a **scheduling recommendation** card suggests which case slot the patient should be in and the estimated time block to reserve.

**Key inputs driving the score:**
| Input | Effect |
|---|---|
| Fossa ovalis thickness > 3.5 mm | High TSP difficulty |
| Septal angle > 85° | High TSP difficulty |
| Prior ablation (redo case) | +18 pts to risk score |
| Persistent AFib | +10 pts to risk score |
| Left atrial diameter > 50 mm | +20 pts to risk score |

---

### 3. Live case monitor
**File:** `LivePanel.jsx`

Real-time view of an ongoing procedure — designed to be visible to the **circulating nurse**, not the physician. Updates every second automatically.

**Top metrics:**
- Current step and step number
- Elapsed time (live clock, ticking in real time)
- TSP duration and whether it was within normal range
- Projected finish time based on remaining average step durations

**Step progress bars (left):**
- Each of the 8 procedure phases shown as a progress bar
- Green = completed, blue = in progress (fills in real time), grey = not started
- Times shown for completed steps

**Alert timeline (right):**
- Timestamped log of events during the case
- Green dots = normal milestones (case started, TSP complete)
- Amber dots = flags worth watching (audio spikes, step running long)
- Pulsing blue dot = current moment (NOW)
- A live insight card at the bottom compares current ablation time to the physician's historical average

---

### 4. Audio insights
**File:** `AudioPanel.jsx`

Shows communication patterns captured during the procedure. Based on the research finding that verbal coordination loops correlate with longer case times.

**Speech density chart (left):**
- Each bar = 1 minute of audio activity
- Blue bars = normal speech density
- Amber bars = communication spike (multiple rapid exchanges)
- Red bars = confirmation loop (same phrase repeated 3+ times)
- Flagged events listed below with timestamps and phase context

**Aggregate insights (right):**
- Average communication spikes per phase across last 30 cases
- Three key findings from the data:
  - Confirmation loops add ~8 min to ablation time on average
  - TSP audio spikes are detectable ~90s before the step exceeds 10 min
  - Low-speech cases average 31 min vs 47 min for high-speech cases

---

### 5. Case history
**File:** `HistoryPanel.jsx`

Analysis of the full 150-case dataset (Jan–Oct 2025).

**Top metrics:** avg case time, TSP outliers, complex case rate, total cases analysed

**Risk score vs case time scatter (left):**
- Each dot = one case, coloured by physician (A = blue, B = amber, C = green)
- Filter buttons to isolate by physician
- Shows the positive correlation between predicted risk and actual case time

**Step breakdown bar chart (right):**
- Average duration per phase by physician side by side
- Immediately shows where Dr. B's cases differ from Dr. A's (TSP and ablation are the biggest gaps)

**Flagged cases table:**
- Lists all cases with clinical notes (CTI, PST BOX, SVC, TROUBLESHOOT, AAFL)
- Sortable view of the cases that drove the highest case times

---

## Key data findings (for the presentation)

- **Ablation duration** has the strongest correlation with case time (r = 0.76)
- **Dr. B's cases** average 49.4 min vs 33.6 min for Dr. A — but case mix (more complex cases) explains part of this
- **4 TSP outliers** (all Dr. B): TSP took 22–37 min instead of the normal 2–8 min
- **Flagged cases** averaged 55 min vs 38 min for routine cases (+45%)
- **Case #57** (AAFL + PST BOX) hit 159 min — 3.9× the median

---

## Tech stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Dev server and bundler |
| Recharts | Scatter and bar charts in History panel |
| DM Sans + DM Mono | Typography (loaded from Google Fonts) |

No backend. All data is in `src/data.js`. The risk score and TSP predictions are computed client-side in `src/utils.js`.

---

## Contributing

Each panel is a self-contained component — you can edit one without touching the others. Shared UI pieces (cards, pills, progress bars, timeline items) live in `ui.jsx` so changes there apply everywhere.

If you add a new patient field in `IntakePanel.jsx`, make sure to also update the patient object shape in `App.jsx` (the `handleNewPatient` function) and add it to the `PATIENTS` array type in `data.js`.