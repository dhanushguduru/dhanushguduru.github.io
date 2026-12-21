export type ProjectCategory = 'Robotics' | 'CAD & Physics' | 'Firmware' | 'Software';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectBomItem {
  subsystem: string;
  component: string;
  details: string;
}

export interface ProjectVerificationRow {
  check: string;
  outcome: 'PASS' | 'VERIFIED';
  measured: string;
}

export interface ProjectRepoPath {
  path: string;
  description: string;
}

export interface ProjectMedia {
  label: string;
  url: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  status: 'Active' | 'Verified' | 'Shipped';
  featured: boolean;
  summary: string;
  repoUrl: string;
  liveSimUrl?: string;
  coverImage?: string;
  previewGif?: string;
  tags: string[];
  metrics: ProjectSpec[];
  gallery: ProjectMedia[];
  architecture: string[];
  verification: ProjectVerificationRow[];
  bom: ProjectBomItem[];
  repoPaths: ProjectRepoPath[];
  relatedPostSlug?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'esp32-self-balancing-robot',
    title: 'ESP32 Self-Balancing Robot',
    subtitle: '3-Tier Support-Free CAD, ESP-IDF C++20 3-Loop Firmware & MuJoCo LQR',
    category: 'Robotics',
    year: '2026',
    status: 'Verified',
    featured: true,
    summary:
      'An open-source two-wheeled self-balancing robot built around a 3-tier modular 3D-printable PLA chassis, dual BTS7960 43A drivers, JGB37-520 geared encoders, a 500 Hz / 100 Hz / 50 Hz cascaded ESP-IDF C++20 firmware, and a continuous-time LQR MuJoCo 4.2 simulation running live in WebAssembly.',
    repoUrl: 'https://github.com/dhanushguduru/esp32-self-balancing-robot',
    liveSimUrl: 'https://dhanushguduru.github.io/esp32-self-balancing-robot/',
    coverImage:
      'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/banner.png',
    previewGif:
      'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/sim_balance.gif',
    tags: ['ESP-IDF C++20', 'MuJoCo 4.2', 'LQR Control', 'Fusion 360', 'WASM'],
    metrics: [
      { label: 'Inner Attitude Loop', value: '500 Hz (2 ms)' },
      { label: 'Control Method', value: 'LQR + 3-Loop Cascade' },
      { label: 'Disturbance Recovery', value: '1.6 N push → 0.48° pitch' },
      { label: 'Chassis Footprint', value: '60 × 128 mm (3 tiers)' },
      { label: 'Motor PWM', value: '20 kHz Silent LEDC' },
      { label: 'Encoders', value: '1320 CPR 4× PCNT' },
    ],
    gallery: [
      {
        label: 'MuJoCo LQR Demo',
        url: 'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/sim_balance.gif',
        caption: 'Recovers from a 6° initial tilt, tracks +0.28 m step, and rejects a 1.6 N impulse at t = 4.20 s.',
      },
      {
        label: 'CAD Assembly',
        url: 'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/cad_assembly.png',
        caption: 'Full Autodesk Fusion 360 3-tier assembly seated in the support-free bench stand.',
      },
      {
        label: 'Telemetry Plot',
        url: 'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/sim_telemetry.png',
        caption: 'Closed-loop pitch angle, position step response, and motor torque telemetry.',
      },
      {
        label: 'Project Banner',
        url: 'https://raw.githubusercontent.com/dhanushguduru/esp32-self-balancing-robot/main/assets/banner.png',
        caption: 'Hardware + CAD + MuJoCo overview banner.',
      },
    ],
    architecture: [
      'Inner 500 Hz attitude loop runs PD+I stabilization from fused MPU6050 complementary pitch and gyro rate.',
      'Middle 100 Hz velocity & position loop reads hardware PCNT 4× quadrature counters and outputs bounded ±8° pitch setpoints.',
      'Outer 50 Hz yaw loop maintains heading via differential torque offsets, with a ±35° tilt safety cutout disabling BTS7960 EN pins.',
      'Every structural floor prints upright on Z=0 with zero supports using 5.8 mm 45° chamfers and side-entry captive M3 hex-nut pockets.',
    ],
    verification: [
      { check: 'Initial Tilt Recovery (MuJoCo)', outcome: 'VERIFIED', measured: '6.0° initial pitch stabilized without overshoot' },
      { check: 'Forward Position Step', outcome: 'VERIFIED', measured: '+0.28 m closed-loop tracking' },
      { check: 'Impulse Push Rejection', outcome: 'PASS', measured: '1.6 N at t = 4.20 s → 0.48° steady pitch' },
      { check: 'Automated CI Simulation', outcome: 'PASS', measured: 'test_balance.py passes on GitHub Actions' },
    ],
    bom: [
      { subsystem: 'Compute & IMU', component: 'ESP32 + MPU6050 PCB (50 × 70 mm)', details: 'Floor 2 on 6 mm filleted standoffs, 400 kHz I²C' },
      { subsystem: 'Motor Drivers', component: '2× BTS7960 43A H-Bridge', details: 'Floor 1 tapered standoffs, 20 kHz LEDC PWM' },
      { subsystem: 'Actuators', component: '2× JGB37-520 12V Geared Motors', details: '65 mm wheels, ±89.06 mm wheel track, 6 mm hex couplings' },
      { subsystem: 'Power', component: '3S 18650 Triangular Pack + LM2596S', details: 'Floor 3 strap tray + 41.41° tilted regulator pad' },
    ],
    repoPaths: [
      { path: 'cad/', description: 'Fusion 360 (.f3d), STEP, STL, and slicer-ready 3MF parts' },
      { path: 'firmware/', description: 'ESP-IDF v5 C++20 3-loop controller, PCNT & MPU6050 drivers' },
      { path: 'simulation/', description: 'MuJoCo MJCF model, LQR Riccati solver & test_balance.py' },
      { path: 'web/', description: 'Browser MuJoCo WebAssembly + Three.js interactive simulator' },
    ],
    relatedPostSlug: 'three-control-loops-esp32-balancer',
  },
  {
    slug: 'micro-quadcopter-8520',
    title: '8520 Micro Quadcopter',
    subtitle: '74.5 g Ducted Micro Drone Validated with CalculiX FEM, OpenFOAM CFD & MuJoCo',
    category: 'CAD & Physics',
    year: '2026',
    status: 'Verified',
    featured: true,
    summary:
      'An open-source 74.5 g brushed micro quadcopter powered by 8520 coreless motors, 55 mm 2-blade props, and a XIAO ESP32-S3 + MPU6050 flight stack. Structurally validated with CalculiX FEM, aerodynamically characterized in OpenFOAM CFD, and flown inside a live MuJoCo WebAssembly simulator.',
    repoUrl: 'https://github.com/dhanushguduru/micro-quadcopter-8520',
    liveSimUrl: 'https://dhanushguduru.github.io/micro-quadcopter-8520/',
    coverImage:
      'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/media/banner.png',
    previewGif:
      'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/media/mujoco_flight.gif',
    tags: ['MuJoCo WASM', 'CalculiX FEM', 'OpenFOAM CFD', 'XIAO ESP32-S3', 'Fusion 360'],
    metrics: [
      { label: 'All-Up Weight', value: '74.5 g (21.69 g PLA frame)' },
      { label: 'FEM Safety', value: '< 0.02% PLA yield @ 10G' },
      { label: '1st Vibration Mode', value: '617.5 – 641.4 Hz' },
      { label: 'CFD Drag (@ 8 m/s)', value: '0.1113 N (CdA 0.00289 m²)' },
      { label: 'Hover Downwash Loss', value: '4.3% thrust loss' },
      { label: 'Flight Controller', value: 'XIAO ESP32-S3 + MPU6050' },
    ],
    gallery: [
      {
        label: '7.5s Flight Mission',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/media/mujoco_flight.gif',
        caption: 'Cascaded PID hover & trajectory flight incorporating OpenFOAM CFD drag and downwash.',
      },
      {
        label: 'Fusion 360 Iso',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/media/fusion_iso.png',
        caption: 'Ducted DroneFrame CAD with 6×11 mm lightening windows and motor clamping slits.',
      },
      {
        label: 'Figure-8 Aerobatics',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/media/mujoco_figure8.gif',
        caption: '9.0 s figure-8 flight test inside the MuJoCo physics world.',
      },
      {
        label: 'Flight Keyframes',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-quadcopter-8520/main/simulation/mujoco/flight_keyframes.png',
        caption: '5-frame mission trajectory breakdown from takeoff to hover recovery.',
      },
    ],
    architecture: [
      'Parametric Fusion 360 + FreeCAD B-Rep frame (21.69 g) featuring 0.8 mm vertical clamping slits for 8520 brushed pods and M2 silicone IMU isolation holes.',
      'CalculiX finite element modal and 10G drop-load analysis confirming first 8 vibration modes sit above 617 Hz — cleanly decoupled from rotor harmonics.',
      'OpenFOAM steady-state CFD extracts body drag (0.1113 N at 8 m/s) and 4.3% ducted hover downwash interference fed straight into the MuJoCo SimPlugin.',
      'Includes 6 verified simulation scenarios: flight mission, figure-8, square patrol, 5.5 m/s crosswind gust rejection, 1.5 m mid-air drop recovery, and 360° turntable.',
    ],
    verification: [
      { check: 'CalculiX 10G Landing Stress', outcome: 'PASS', measured: '< 0.02% of PLA yield strength' },
      { check: 'CalculiX Modal Analysis', outcome: 'VERIFIED', measured: 'First 8 modes at 617.5 – 641.4 Hz' },
      { check: 'OpenFOAM Drag & Downwash', outcome: 'VERIFIED', measured: '0.1113 N @ 8 m/s · 4.3% hover downwash loss' },
      { check: 'Crosswind & Drop Recovery', outcome: 'PASS', measured: '5.5 m/s gust & 1.5 m mid-air drop stabilized' },
    ],
    bom: [
      { subsystem: 'Airframe', component: 'DroneFrame Ducted PLA Chassis', details: '21.69 g solid PLA, 6×11 mm duct lightening windows' },
      { subsystem: 'Propulsion', component: '4× 8520 Coreless + 55 mm Props', details: 'Press-fit clamping pods with 0.8 mm flex slits' },
      { subsystem: 'Avionics', component: 'Seeed XIAO ESP32-S3 + MPU6050', details: '3.0 mm top-deck M2 silicone vibration-damping mounts' },
      { subsystem: 'Thermal', component: 'Center & Battery Cooling Vents', details: '7 mm deck & 5 mm battery-tray airflow cutouts' },
    ],
    repoPaths: [
      { path: 'cad/', description: 'Fusion 360 assembly, FreeCAD FCStd, STEP, STL & 3MF exports' },
      { path: 'docs/ANALYSIS.md', description: 'CalculiX FEM & OpenFOAM CFD methodology and results' },
      { path: 'docs/BOM.md', description: '74.49 g full mass budget and component breakdown' },
      { path: 'simulation/mujoco/', description: 'MJCF drone model, SimPlugin & Dear ImGui flight UI' },
    ],
    relatedPostSlug: 'simulating-cad-in-mujoco-wasm',
  },
  {
    slug: 'micro-rover-4wd',
    title: 'MicroRover-4WD',
    subtitle: '410 g Support-Free 45° PLA Skid-Steer Rover with MuJoCo Arena Verification',
    category: 'Robotics',
    year: '2026',
    status: 'Verified',
    featured: true,
    summary:
      'Compact 99 × 70 × 67 mm 4WD skid-steer rover engineered for zero-support FDM printing, featuring snap-in N20 gearmotor cradles, a 3-tier electronics stack (XIAO ESP32-S3, MPU6050, HG7881, 3S 18650), and multi-scenario ramp & obstacle physics verification in MuJoCo 4.2.',
    repoUrl: 'https://github.com/dhanushguduru/micro-rover-4wd',
    liveSimUrl: 'https://dhanushguduru.github.io/micro-rover-4wd/',
    coverImage:
      'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/images/banner.png',
    previewGif:
      'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/videos/rover_ramp_climb.gif',
    tags: ['MuJoCo 4.2', 'Support-Free CAD', 'Skid-Steer', 'XIAO ESP32-S3', 'Task Studio'],
    metrics: [
      { label: 'Enclosure Size', value: '99.0 × 70.0 × 67.0 mm' },
      { label: 'Calibrated Mass', value: '410.0 g (121.78 g PLA)' },
      { label: 'Drivetrain', value: '4× N20 100 RPM (±0.18 N·m)' },
      { label: 'Motor Retention', value: 'Snap-in 10.8 mm Cradles' },
      { label: 'Power Pack', value: '3S 18650 + LX-LISC-V2' },
      { label: 'Wheel Friction', value: 'condim=4 (μ=1.15)' },
    ],
    gallery: [
      {
        label: 'Ramp & Bump Rollout',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/videos/rover_ramp_climb.gif',
        caption: '10 s MuJoCo arena rollout climbing ramps, crossing bumps, and executing skid-steer turns.',
      },
      {
        label: 'CAD Front Iso',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/images/cad_assembly_front_iso.png',
        caption: 'Support-free 45° diamond vents and flush front USB-C access for XIAO ESP32-S3.',
      },
      {
        label: 'Exploded Assembly',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/videos/rover_exploded_view.gif',
        caption: '8 s exploded mechanical stack showing battery tray, PCB, HG7881 driver, and N20 cradles.',
      },
      {
        label: 'MuJoCo Arena',
        url: 'https://raw.githubusercontent.com/dhanushguduru/micro-rover-4wd/main/docs/images/mujoco_arena.png',
        caption: 'Full MuJoCo obstacle arena and Task Studio verification environment.',
      },
    ],
    architecture: [
      '45°-peaked USB-C cutouts, diamond side vents, and 10.80 mm top-throat snap-in N20 cradles eliminate all slicer support material.',
      'Vertical spatial packaging places 4× N20 motors + HG7881 driver on the lower tier (Z=3–17 mm), 50×70 mm controller PCB in the middle, and 3S 18650 pack under the 3.5 mm lid.',
      'Calibrated MuJoCo model matches exact CAD mass (410.0 g), wheel track, and simulated MPU6050 accelerometer/gyro sites for heading-hold control.',
    ],
    verification: [
      { check: 'Calibrated Mass Budget', outcome: 'VERIFIED', measured: '410.0 g total (362 g body + 4×12 g wheels)' },
      { check: 'Support-Free Printability', outcome: 'PASS', measured: '45° vents, USB-C peak & flat-print lid' },
      { check: 'Ramp & Bump Arena Rollout', outcome: 'PASS', measured: '10 s climb, bump cross & skid-steer turn' },
    ],
    bom: [
      { subsystem: 'Chassis', component: '4WD_Chassis_Base + Lid', details: '121.78 g PLA, 4× M3 counterbored lid fasteners' },
      { subsystem: 'Drivetrain', component: '4× N20 100 RPM + 34 mm Wheels', details: 'HG7881 4-channel H-bridge driver' },
      { subsystem: 'Compute & IMU', component: 'XIAO ESP32-S3 + MPU6050', details: '50×70 mm proto PCB + MP1584 5V buck' },
      { subsystem: 'Battery & Switch', component: '3S 18650 + KCD1-11 + LX-LISC-V2', details: 'Balanced USB-C charger bay & rear rocker switch' },
    ],
    repoPaths: [
      { path: 'robot_4wd_rover/model.xml', description: 'SI-calibrated MuJoCo MJCF model with MPU6050 sensor sites' },
      { path: 'docs/images/', description: 'Fusion 360 renders, arena snapshots & turntable keyframes' },
      { path: 'docs/videos/', description: 'Exploded assembly, 6-stage build & ramp rollout videos' },
    ],
    relatedPostSlug: 'support-free-fdm-robotics-design',
  },
  {
    slug: 'sql-chat-bot',
    title: 'SQL Chat Bot',
    subtitle: 'Natural-Language-to-SQL Query Engine & Conversational Database Assistant',
    category: 'Software',
    year: '2024',
    status: 'Shipped',
    featured: false,
    summary:
      'A Python conversational assistant that translates plain-English questions into schema-aware SQL queries, executes read queries safely against relational tables, and formats structured answers for rapid data exploration.',
    repoUrl: 'https://github.com/dhanushguduru/SQL_Chat_Bot',
    tags: ['Python', 'NL-to-SQL', 'LLM Tooling', 'Database'],
    metrics: [
      { label: 'Runtime', value: 'Python 3 + Virtualenv' },
      { label: 'Interface', value: 'Conversational Web App' },
      { label: 'Core Capability', value: 'Schema-Grounded SQL Gen' },
      { label: 'Deployment', value: 'app.py Standalone' },
    ],
    gallery: [],
    architecture: [
      'Inspects active database schema metadata before prompting so generated SQL references real table and column names.',
      'Separates natural-language intent parsing from parameterized/read-scoped query execution.',
      'Presents both the generated SQL statement and tabular query result so users can verify accuracy.',
    ],
    verification: [
      { check: 'Schema-Aware Prompting', outcome: 'VERIFIED', measured: 'Introspects table & column metadata prior to generation' },
      { check: 'Standalone Runner', outcome: 'PASS', measured: 'Reproducible venv + requirements.txt launch via app.py' },
    ],
    bom: [
      { subsystem: 'Application', component: 'app.py', details: 'Interactive chat loop and query orchestration' },
      { subsystem: 'Dependencies', component: 'requirements.txt', details: 'Isolated Python virtual environment setup' },
    ],
    repoPaths: [
      { path: 'app.py', description: 'Main conversational UI and query orchestration entrypoint' },
      { path: 'requirements.txt', description: 'Pinned Python dependencies for clean virtualenvs' },
    ],
    relatedPostSlug: 'building-nl-to-sql-assistant',
  },
];
