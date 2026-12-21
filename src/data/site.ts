export const SITE_CONFIG = {
  brand: 'DG // LAB',
  fullName: 'Dhanush Guduru',
  role: 'Robotics, Embedded Systems & Software Engineer',
  tagline:
    'Designing support-free hardware, real-time ESP32 firmware, and physics-verified MuJoCo simulations — then shipping them open-source.',
  location: 'Hyderabad, India',
  email: 'dhanush.guduru45@gmail.com',
  githubUrl: 'https://github.com/dhanushguduru',
  linkedinUrl: 'https://www.linkedin.com/in/guduru-dhanush',
  siteUrl: 'https://dhanushguduru.github.io',
};

export interface Capability {
  id: string;
  code: string;
  title: string;
  summary: string;
  tools: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'cad',
    code: '01 // CAD & DFM',
    title: 'Parametric CAD & Support-Free 3D Printing',
    summary:
      'Multi-tier mechanical assemblies engineered in Fusion 360 and FreeCAD with 45° overhang rules, captive M3 nut slots, and calibrated PLA mass budgets.',
    tools: ['Fusion 360', 'FreeCAD', 'STEP / 3MF', 'FDM DFM'],
  },
  {
    id: 'firmware',
    code: '02 // EMBEDDED',
    title: 'Real-Time Control Loops & Firmware',
    summary:
      'Deterministic C++20 firmware on ESP-IDF v5 and Arduino/ESP32-S3 with hardware PCNT quadrature decoding, 20 kHz silent PWM, and IMU sensor fusion.',
    tools: ['ESP-IDF v5', 'C++20', 'FreeRTOS', 'MPU6050 / PCNT'],
  },
  {
    id: 'physics',
    code: '03 // SIM & CAE',
    title: 'MuJoCo Physics, FEM & CFD Validation',
    summary:
      'Closed-loop LQR and cascaded PID verification in MuJoCo 4.2, structural modal checks in CalculiX, OpenFOAM drag analysis, and WebAssembly browser sims.',
    tools: ['MuJoCo 4.2', 'CalculiX FEM', 'OpenFOAM CFD', 'WASM + Three.js'],
  },
  {
    id: 'software',
    code: '04 // SOFTWARE',
    title: 'Full-Stack Tools & AI Workflows',
    summary:
      'Developer tools, interactive telemetry web apps, and Python natural-language interfaces for structured data querying and hardware automation.',
    tools: ['TypeScript', 'React', 'Python', 'GitHub Actions'],
  },
];
