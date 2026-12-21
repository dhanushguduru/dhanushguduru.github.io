export const SITE_CONFIG = {
  brand: 'DG // LAB',
  fullName: 'Dhanush Guduru',
  role: 'Robotics, Embedded Systems & Software Engineer',
  tagline:
    'Designing support-free hardware, deterministic ESP32 firmware, and physics-verified MuJoCo simulations — shipped open-source from CAD to browser.',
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
      'Multi-tier mechanical assemblies modeled in Fusion 360 and FreeCAD with 45° bridge chamfers, captive M3 hex-nut pockets, and calibrated PLA mass budgets.',
    tools: ['Fusion 360', 'FreeCAD', 'STEP / 3MF', 'FDM DFM'],
  },
  {
    id: 'firmware',
    code: '02 // EMBEDDED',
    title: 'Real-Time Control Loops & Firmware',
    summary:
      'Deterministic C++20 firmware on ESP-IDF v5 and ESP32-S3 featuring hardware PCNT quadrature decoding, 20 kHz silent LEDC PWM, and IMU sensor fusion.',
    tools: ['ESP-IDF v5', 'C++20', 'FreeRTOS', 'MPU6050 / PCNT'],
  },
  {
    id: 'physics',
    code: '03 // SIM & CAE',
    title: 'MuJoCo Physics, FEM & CFD Validation',
    summary:
      'Closed-loop LQR and cascaded PID verification in MuJoCo 4.2, structural modal checks in CalculiX, OpenFOAM drag analysis, and WebAssembly browser twins.',
    tools: ['MuJoCo 4.2', 'CalculiX FEM', 'OpenFOAM CFD', 'WASM + Three.js'],
  },
  {
    id: 'software',
    code: '04 // SOFTWARE',
    title: 'Developer Tooling & Web Systems',
    summary:
      'Interactive simulation frontends, TypeScript web apps, CI/CD release gates, and Python natural-language interfaces for structured data querying.',
    tools: ['TypeScript', 'React', 'Python', 'GitHub Actions'],
  },
];

export interface PipelineStage {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  artifact: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 'STAGE 01',
    title: 'Parametric CAD & DFM',
    subtitle: 'Fusion 360 · FreeCAD',
    detail: 'Upright Z=0 printability with 45° chamfers, elephant-foot relief, and captive M3 pockets.',
    artifact: '.f3d / .step / .3mf',
  },
  {
    step: 'STAGE 02',
    title: 'Structural & Aero CAE',
    subtitle: 'CalculiX · OpenFOAM',
    detail: 'Extract modal resonances, 10G drop safety factors, body drag CdA, and downwash penalties.',
    artifact: 'FEM / CFD Metrics',
  },
  {
    step: 'STAGE 03',
    title: 'MuJoCo Digital Twin',
    subtitle: 'MJCF · LQR / PID · WASM',
    detail: 'Calibrate SI inertia tensors, tune controllers, and compile browser-runnable simulations.',
    artifact: 'Live WASM Sim',
  },
  {
    step: 'STAGE 04',
    title: 'Embedded Silicon',
    subtitle: 'ESP-IDF v5 · C++20',
    detail: 'Deploy deterministic 500 Hz FreeRTOS loops with PCNT encoders and 20 kHz motor PWM.',
    artifact: 'Flashed Hardware',
  },
];
