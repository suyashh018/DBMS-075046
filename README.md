# DBMS Coursework & Projects (`DBMS-075046`)

This repository contains my coursework and collaborative projects for the **Database Management Systems (DBMS)** course. It demonstrates end-to-end NoSQL database workflows using **MongoDB**, **JavaScript (`mongosh`)**, and **Python**—covering data generation, cleaning, validation, aggregation pipelines, business analysis, and interactive dashboards.

---

## Repository Structure

```text
DBMS/
├── assignment1/        # Library Management Dataset: Cleaning, Import & Basic MongoDB Queries
├── Assignment_2/       # Banking Branches & Loans: Validation & Business Analysis
└── Group_Project/      # Full-Scale Banking Analytics System, Aggregations & Dashboard
```

---

## Assignments & Projects

### 1. Assignment 1 — Library Management Database (`assignment1/`)
Focuses on preparing a clean JSON dataset for a library system, importing it into MongoDB, running foundational queries, and verifying data integrity.

* **Datasets (`data/raw/` & `data/clean/`):** `books.json`, `branches.json`, `loans.json` (`loans_raw.json`), and `members.json`.
* **Scripts (`scripts/`):** `generate_and_clean.py` for preprocessing raw data into clean collections.
* **Queries (`queries/`):**
  * `01_import.js` — Imports cleaned JSON datasets into MongoDB collections.
  * `02_basic_queries.js` — Performs core read/filter/lookup queries on the library database.
  * `03_validation.js` — Runs validation checks across collections.
* **Results (`results/`):** `validation_summary.json` summarizing validation outcomes.
* **Documentation:** [assignment1/README.md](assignment1/README.md)

---

### 2. Assignment 2 — Branch & Loan Business Analysis (`Assignment_2/`)
Focuses on analyzing banking branch performance and loan closure trends over time using MongoDB aggregation scripts and CSV reporting.

* **Datasets (`dataset/`):** `Branches.json` and `Loans.json`.
* **Queries (`queries/`):**
  * `00_validate.js` — Validates dataset structure and completeness.
  * `01_branch_reviews.js` — Evaluates branch-level metrics and performance.
  * `02_closure_by_year.js` — Aggregates loan closure statistics grouped by year.
* **Outputs (`output/`):** `branches.csv` and `years.csv`.
* **Documentation:**
  * [Assignment_2/README.md](Assignment_2/README.md)
  * [Assignment_2/Business_Analysis.md](Assignment_2/Business_Analysis.md)

---

### 3. Group Project — Banking Analytics Platform (`Group_Project/`)
A comprehensive end-to-end banking analytics project featuring multi-collection MongoDB modeling, complex aggregation pipelines, automated validation, visual query outputs, a presentation deck, and an interactive HTML dashboard.

* **Datasets (`data/raw/` & `data/clean/`):**
  * `Accounts.json`, `Branches.json`, `Customers.json`, `Loans.json`, and `Transactions.json`.
* **Aggregation Queries (`queries/` & root scripts):**
  * Organized analytical modules including `A1.js`, `A2.js`, `B1.js`, `C1.js`, `C2.js`, `G1.js`, `L1.js`, `L2.js`, `T1.js`, `T2.js`, `pairs.js`, and `queue.js`.
  * `run.js` executes the query suite, with outputs saved in `output/execution.json` and rendered as charts (`*.png`).
* **Data Pipeline & Validation:**
  * `generate.py` — Generates and prepares project datasets.
  * `validate.py` & `audit.json` — Automated data integrity and audit checks.
  * `compose.yaml` — Containerized setup configuration for running the environment.
* **Dashboard & Presentation:**
  * `Dashboard.html` / `dashboard.py` / `template.html` / `dashboard_model.json` — Interactive banking analytics dashboard.
  * `Banking_Analytics.pptx` — Project presentation deck.
* **Documentation:**
  * [Group_Project/README.md](Group_Project/README.md) — Project overview and run instructions
  * [Group_Project/Data_Model.md](Group_Project/Data_Model.md) — Schema and collection relationships
  * [Group_Project/Query_Guide.md](Group_Project/Query_Guide.md) — Guide to the analytical queries
  * [Group_Project/report.md](Group_Project/report.md) — Detailed analytical report
  * [Group_Project/Gallery.md](Group_Project/Gallery.md) — Visual outputs gallery
  * [Group_Project/Checks.md](Group_Project/Checks.md) — Validation checks
  * [Group_Project/TEAM.md](Group_Project/TEAM.md) — Team members and contributions
  * [Group_Project/VIVA.md](Group_Project/VIVA.md) — Viva preparation notes
  * Additional docs inside `documentation/`: `Cleaning_log.md`, `Data_dictionary.md`, and `Problem_statements.md`.

---

## Tech Stack

* **Database:** MongoDB
* **Query Language / Shell:** JavaScript (`mongosh`)
* **Scripting & Analysis:** Python
* **Data Formats:** JSON, CSV
* **Visualization & Delivery:** HTML (`Dashboard.html`), PNG charts, Markdown, PowerPoint (`.pptx`)
* **Environment:** Docker Compose (`compose.yaml`) for the Group Project

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/suyashh018/DBMS-075046.git
   cd DBMS-075046
   ```

2. **Prerequisites:**
   * [MongoDB](https://www.mongodb.com/) & `mongosh`
   * Python 3.x
   * Docker / Docker Compose (optional, for running `Group_Project/compose.yaml`)

3. **Running a module:**
   * **Assignment 1:** Navigate to `assignment1/` and run `queries/01_import.js`, `02_basic_queries.js`, and `03_validation.js` using `mongosh`.
   * **Assignment 2:** Navigate to `Assignment_2/` and execute the scripts in `queries/` via `mongosh`.
   * **Group Project:** Navigate to `Group_Project/`, follow `README.md` to load datasets and run `queries/` via `run.js` or open `Dashboard.html` in a browser to explore the interactive dashboard.
