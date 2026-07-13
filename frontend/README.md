# Project NRW – IoT-Driven Anomaly Detection for Non-Revenue Water Mitigation

An automated, end-to-end hardware-to-software pipeline integrating Edge Computing (IoT) and Cloud Analytics to monitor water transit networks, detect anomalous distribution losses, and mitigate Non-Revenue Water (NRW) leakages in real-time.

---

## 1. Problem Definition & Justification
Kenya faces a severe water security crisis compounded by failing physical distribution infrastructure. Data from the **Water Services Regulatory Board (WASREB)** shows that utilities lose an average of **42% to 50%** of treated water before it reaches consumers. 

### The Core Challenges:
* **Financial Hemorrhage:** Non-Revenue Water (NRW) costs Kenyan water service providers over **KES 11.6 billion annually** in lost revenues.
* **The Detection Lag:** Current manual billing meters are audited monthly, meaning trunk leakages or illegal bypasses (theft) can run undetected for up to **30 days** before record discrepancies surface.
* **The Technical Gap:** Commercial acoustic or digital leak detectors imported from Europe are capital-prohibitive for local municipal companies. 

**Project NRW** provides a low-cost, real-time early warning telemetry setup designed to resolve these delays from Day One.

---

## 2. The Proposed Innovation: Physical Infrastructure Intelligence
Instead of checking records retrospectively, this pipeline establishes continuous network balancing. By installing low-cost IoT flow sensors at critical pipe junctions (e.g. pilot loop loops), we capture active volumetric transit rates.

* **The Mass-Flow Equation:** When inflows measured at main distribution points fail to match the aggregate water volumes recorded downstream, cloud algorithms trigger incidents immediately ($<10$ seconds detection window), alerting utility managers to the exact geographical sector.

---

## 3. Technical Approach & 3-Layer Architecture

```
  +------------------+         +------------------+         +-------------------------+
  |  Layer 1: EDGE   |  ====>  | Layer 2: TRANSIT |  ====>  |      Layer 3: CLOUD     |
  | ESP32 + Sensors  |  (WiFi) |   GSM Gateway    | (Cells) | Anomaly Engine & Web UI |
  +------------------+         +------------------+         +-------------------------+
```

### Layer 1: Edge & Hardware Model
* Modular sensor rigs pairing industrial-grade **Hall-effect flow sensors** (YF-DN50 / YF-S201) with **ESP32** and **Raspberry Pi** microcontrollers to compile pulse configurations.

### Layer 2: Telemetry Layer
* Encoded transit modules routing flow statistics securely via Wi-Fi networks and GSM cellular modems to cloud endpoints.

### Layer 3: Cloud Anomaly Engine
* A web analytics dashboard written in **Next.js/Vite** and **Python** to track network statistics, evaluate math balances (detecting anomalies when loss exceeds settings default at 5.0%), and host incident response protocols.

### 6-Month Timeline:
* **Month 1-2:** Hardware procurement, flow sensor calibration & firmware optimization.
* **Month 3-4:** Cloud backend configurations, REST API endpoints, and React UI layout hooks.
* **Month 5:** Controlled field deployment of the MVP on Daystar Campus closed loops.
* **Month 6:** Real-world validation, algorithm threshold calibration, and municipal partner commercialization presentations.

---

## 4. Human Capacity & Affiliations

### Daystar Student Innovators:
* **Newton Muchiri Mwangi** (4th Year, BSc. Applied Computer Science) – Principal Architect (Cloud Backend, Telemetry, and Integration).
* **Vivian Njoroge** (3rd Year, BSc. Applied Computer Science) – Lead Frontend Developer.
* **Noel Nanjekho** (BSc. Applied Computer Science) – Machine Learning Expert (Anomaly Classifiers).
* **Oscar Omondi** (4th Year, BSc. Applied Computer Science) – Principal Architect (Backend / Integrations).
* **Sammy Gituma** (4th Year, BSc. Applied Computer Science) – Principal Architect (Cloud Routing & REST).
* **Cedrick Omanwa** (4th Year, BSc. Applied Computer Science) – UI/UX Designer.

### Faculty Mentors:
* **Chris Wekesa** (Full-time Faculty, Daystar University) – Academic Overseer (Compliance & Research).
* **Daniel Njeru** (Faculty Mentor) – Technical Mentor (Interfacing, Signals, and System Safety).

---

## 5. Publications & Academic Output
Telemetry and telemetry metrics gathered during pilot tests will serve as source statistics for a draft research paper:
> **Title:** *"Low-Cost IoT Telemetry for Real-Time Non-Revenue Water Anomaly Detection in Resource-Constrained Environments"*

The team targets submissions to the **Daystar University Academic Journals** and presentations at regional **IEEE or ICT conferences** to showcase applied research contributions.

---

## 6. Local Setup and Deployment

### Installation:
1. Navigate into the frontend root folder:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the dev server locally:
   ```bash
   npm run dev
   ```
4. Build static files for deployment (creates output assets inside `./dist`):
   ```bash
   npm run build
   ```

### Dashboard Configurations:
* **Threshold settings:** Adjust mass-flow tolerance values (default **5.0%**) inside the dashboard's Settings Panel.
* **Alert simulation:** Test dashboard responsiveness by triggering mock pipeline leaks from the settings view.
