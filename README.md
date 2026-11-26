# EHRA - Emergency Health Record Access System

An Ayushman Bharat Digital Mission (ABDM) and HL7 FHIR-aligned emergency health records exchange simulation for hospital casualties and emergency rooms.

---

## 🚀 Quick Start Guide (How to Run in VS Code)

### Prerequisites
Make sure you have **Node.js** (version 18 or higher) and **npm** installed on your laptop.
- Check by opening your terminal or Command Prompt:
  ```bash
  node -v
  npm -v
  ```
- If not installed, download the LTS version from: [https://nodejs.org](https://nodejs.org)

---

### Step-by-Step Instructions

#### 1. Extract the ZIP File
- Right-click `ehra-emergency-health-access.zip` on your laptop.
- Select **Extract All...** (Windows) or double-click to uncompress (macOS/Linux).
- You will get a folder named `ehra-emergency-health-access`.

#### 2. Open in VS Code
- Open **Visual Studio Code**.
- Click **File** > **Open Folder...** (or `Ctrl+K Ctrl+O` on Windows, `Cmd+O` on Mac).
- Select the extracted `ehra-emergency-health-access` folder.

#### 3. Open the Built-in Terminal
- In VS Code, press `` Ctrl+` `` (Control + Backtick) or go to **Terminal** > **New Terminal**.

#### 4. Install Dependencies
Run the following command in the terminal:
```bash
npm install
```
*(This will install React 19, Vite, Tailwind CSS, Lucide icons, and TypeScript types).*

#### 5. Start the Development Server
Run:
```bash
npm run dev
```

#### 6. Open in Your Browser
- In the terminal, you will see a local URL, typically:
  ```
  ➜  Local:   http://localhost:3000/
  ```
- Hold `Ctrl` (or `Cmd`) and click the link, or open your web browser and navigate to:
  `http://localhost:3000`

---

## 🛠️ Key Project Scripts

- `npm run dev`: Starts the local Vite development server with hot reload.
- `npm run build`: Compiles TypeScript and creates a production-ready build in `/dist`.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Validates TypeScript types across all files (`tsc --noEmit`).

---

## 📁 Project Architecture & Directory Structure

```text
├── index.html                   # HTML entry point with Plus Jakarta Sans & JetBrains Mono
├── package.json                 # Project dependencies & npm run scripts
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite bundler configuration
├── public/                      # Static assets and downloadable files
│   └── ehra-emergency-health-access.zip
└── src/
    ├── main.tsx                 # React DOM root render
    ├── App.tsx                  # Main router & emergency triage state controller
    ├── index.css                # Tailwind CSS v4 setup & typography
    ├── types/
    │   └── index.ts             # TypeScript interfaces (Patient, HospitalNode, FHIR, Audit)
    ├── data/
    │   ├── mockPatients.ts      # Clinical patient profiles (Allergies, Meds, Implants, Blood Groups)
    │   ├── mockHospitals.ts     # Federated hospital nodes (AIIMS, Apollo, Fortis, Narayana)
    │   └── mockFhirRecords.ts   # HL7 FHIR v4.0.1 clinical records & lab panels
    ├── utils/
    │   └── cryptoSim.ts         # Verhoeff Aadhaar validation, masking, SHA-256 hash chaining
    ├── components/
    │   ├── Header.tsx           # Top navigation bar & quick trauma drill trigger
    │   ├── ScannerTriageView.tsx# Camera scanner, optical simulator & break-glass triage console
    │   ├── FederatedEhrView.tsx # Federated hospital network browser & FHIR JSON inspector
    │   ├── AadhaarCardView.tsx  # Official UIDAI Aadhaar & NHA ABHA physical cards
    │   ├── CardStudioView.tsx   # Custom patient enrollee & printable ID generator
    │   ├── TokenizationSecurityView.tsx # DPDP Act 2023 §7(d) & 5-stage tokenization explainer
    │   ├── AuditLedgerView.tsx  # Tamper-evident immutable cryptographic audit ledger
    │   └── NotificationModal.tsx# Kin emergency SMS dispatch simulator
    └── assets/images/           # High-resolution clinical triage imagery
```

---

## ⚖️ Legal & Architectural Compliance
- **The Aadhaar Act, 2016 (Section 29)**: Strictly prohibits raw 12-digit Aadhaar database storage. This app implements UIDAI-standard tokenization to generate ABHA identifiers.
- **DPDP Act, 2023 (Section 7(d))**: Medical emergency break-glass exemption allowing life-saving record access when a patient is comatose or incapacitated.
- **HL7 FHIR Release 4**: Industry-standard interoperable healthcare data model.
