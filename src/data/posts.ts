export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  table?: BlogTable;
  code?: {
    language: string;
    filename?: string;
    snippet: string;
  };
  callout?: {
    title: string;
    body: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  featured?: boolean;
  category: 'Control Theory' | 'CAD & DFM' | 'MuJoCo & CAE' | 'Software';
  tags: string[];
  relatedProjectSlug?: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'three-control-loops-esp32-balancer',
    title: 'Three Control Loops on an ESP32: Cascaded 500 Hz Attitude, Velocity & Yaw Stabilization',
    subtitle:
      'Breaking down how a two-wheeled robot stays upright at 500 Hz with ESP-IDF v5 C++20, hardware PCNT quadrature counters, and 20 kHz LEDC PWM.',
    date: '2026-12-20',
    readTime: '7 min read',
    featured: true,
    category: 'Control Theory',
    tags: ['ESP-IDF', 'C++20', 'LQR', 'PID', 'FreeRTOS'],
    relatedProjectSlug: 'esp32-self-balancing-robot',
    sections: [
      {
        id: 'why-single-loop-fails',
        heading: 'Why Single-Loop PID Isn’t Enough',
        paragraphs: [
          'A naive single-loop pitch PID controller can keep a balancing robot upright for a few seconds, but it inevitably drifts across the room. As soon as the center of mass has a tiny static offset or the floor isn’t perfectly level, the robot accelerates indefinitely trying to chase zero pitch.',
          'The clean fix is a cascaded three-loop architecture running at separated time scales: an inner 500 Hz attitude loop that reacts immediately to pitch tilt, a middle 100 Hz velocity/position loop that tilts the desired pitch setpoint to hold position, and an outer 50 Hz yaw loop that keeps heading locked.',
        ],
        table: {
          headers: ['Loop', 'Rate', 'Controller', 'Inputs', 'Output'],
          rows: [
            ['1. Inner Attitude', '500 Hz (2 ms)', 'PD + I', 'MPU6050 pitch θ, rate θ̇', 'Base wheel drive u_bal'],
            ['2. Middle Vel / Pos', '100 Hz (10 ms)', 'PI + P', 'PCNT velocity v & position x', 'Pitch setpoint θ_sp (±8° max)'],
            ['3. Outer Heading', '50 Hz (20 ms)', 'P', 'MPU6050 yaw rate ψ̇', 'Differential offset ±Δu'],
            ['Safety Cutout', '500 Hz', 'Threshold', '|θ| > 35°', 'Disables BTS7960 EN pins'],
          ],
        },
      },
      {
        id: 'hardware-timing',
        heading: 'Hardware Timing: PCNT Quadrature & 20 kHz Silent PWM',
        paragraphs: [
          'Software interrupt encoders miss edges under load. On the ESP32, the built-in Pulse Counter (PCNT) peripheral decodes 4× quadrature channels in hardware at 1320 CPR with glitch filtering, leaving the CPU completely free.',
          'Similarly, driving the dual BTS7960 43A H-bridges at 20 kHz via ESP32 LEDC eliminates audible motor whine while giving smooth low-speed torque once a small deadzone stiction compensation offset is added.',
        ],
        code: {
          language: 'cpp',
          filename: 'firmware/main/balance_controller.cpp',
          snippet: `// 500 Hz deterministic FreeRTOS tick (vTaskDelayUntil)
const float theta_err = theta_setpoint - mpu.pitch_rad();
const float u_bal = kp_pitch * theta_err - kd_pitch * mpu.pitch_rate() + ki_pitch * err_int;

// 100 Hz middle loop updates theta_setpoint (clamped to ±8 deg)
if (tick % 5 == 0) {
  theta_setpoint = clamp(kp_vel * (v_ref - v_meas) + kp_pos * (x_ref - x_meas), -0.14f, 0.14f);
}

// 50 Hz outer yaw loop adds differential torque
const float u_left  = u_bal - delta_yaw;
const float u_right = u_bal + delta_yaw;`,
        },
      },
      {
        id: 'mujoco-lqr-validation',
        heading: 'Validating Gains in MuJoCo LQR Before Flashing',
        paragraphs: [
          'Before risking stripped gears or runaway wheels on a desk, I exported the Fusion 360 chassis inertia and motor limits into MuJoCo 4.2 and solved the continuous-time Algebraic Riccati Equation over [x, x_dot, pitch, pitch_dot].',
          'In simulation, the robot recovers cleanly from a 6° initial tilt, executes a +0.28 m position step, and absorbs a 1.6 N lateral impulse at t = 4.20 s while settling back to 0.48° steady pitch.',
        ],
        callout: {
          title: 'Verified Simulation Benchmark',
          body: '6° initial pitch recovery + 0.28 m forward step + 1.6 N disturbance impulse rejected without falling (steady pitch = 0.48°).',
        },
      },
    ],
  },
  {
    slug: 'support-free-fdm-robotics-design',
    title: 'Support-Free FDM Design for Robotics: Captive M3 Nut Slots, 45° Bridges & Tolerance Stacks',
    subtitle:
      'Lessons from printing multi-tier enclosures and snap-in drivetrain mounts upright on Z=0 with zero slicer supports.',
    date: '2026-12-18',
    readTime: '6 min read',
    category: 'CAD & DFM',
    tags: ['Fusion 360', 'DFM', '3D Printing', 'PLA'],
    relatedProjectSlug: 'micro-rover-4wd',
    sections: [
      {
        id: 'print-bed-first',
        heading: 'Designing Around the Print Bed From Sketch #1',
        paragraphs: [
          'Support material ruins fastener tolerances, scars internal electronics bays, and wastes filament. When designing the 3-tier self-balancing robot and the 99 × 70 × 67 mm MicroRover-4WD chassis, every overhang was constrained directly inside Fusion 360 so the slicer never needs a single support pillar.',
          'All vertical walls, standoffs, and battery trays start flat at Z=0 with 0.6–0.8 mm bottom perimeter chamfers to neutralize elephant’s foot so stacked floors seat flush on the first print.',
        ],
        table: {
          headers: ['DFM Feature', 'Geometry Spec', 'Purpose'],
          rows: [
            ['Boss Undersides', '5.8 mm × 45° chamfer', 'Self-supporting overhangs under top pockets'],
            ['Base Perimeter', '0.6–0.8 mm chamfer', 'Elephant-foot relief for flush floor stacking'],
            ['Captive M3 Slots', '5.8 × 3.0 mm side pocket', 'Captive 5.5 mm hex nuts with V-stop seating'],
            ['N20 Snap Cradles', '10.80 mm throat + 45° bevel', 'Tool-less top-down gearmotor insertion'],
          ],
        },
      },
      {
        id: 'captive-nuts-and-cradles',
        heading: 'Captive Hex Nuts & Snap-In Motor Cradles',
        paragraphs: [
          'Heat-set inserts are great, but side-entry captive M3 hex-nut pockets (5.8 × 3.0 mm slots with 45° peaked ceilings) require zero soldering iron work and resist pull-out through solid PLA shear.',
          'For the MicroRover-4WD, instead of fiddly bracket screws, each N20 gearmotor snaps from above through a 10.80 mm throat with 45° lead-in bevels directly into a contoured cradle—cutting assembly time to under a minute.',
        ],
        callout: {
          title: 'Recommended Slicer Baseline',
          body: '0.20 mm layer height · 0.4 mm nozzle · 4–5 perimeters for boss stiffness · 25–35% gyroid infill · PETG, ASA, or PLA+.',
        },
      },
    ],
  },
  {
    slug: 'simulating-cad-in-mujoco-wasm',
    title: 'From Fusion 360 to Browser Physics: Running MuJoCo 4.2 + CFD/FEM Models in WebAssembly',
    subtitle:
      'How exact CAD mass properties, CalculiX structural checks, and OpenFOAM drag terms turn static renders into interactive browser simulators.',
    date: '2026-12-15',
    readTime: '8 min read',
    category: 'MuJoCo & CAE',
    tags: ['MuJoCo', 'WebAssembly', 'OpenFOAM', 'CalculiX'],
    relatedProjectSlug: 'micro-quadcopter-8520',
    sections: [
      {
        id: 'why-cad-renders-lie',
        heading: 'Why CAD Renders Lie (and Physics Doesn’t)',
        paragraphs: [
          'A pretty Fusion 360 render won’t tell you if your 74.5 g micro quadcopter frame resonates with motor harmonics, or whether a 4.3% hover downwash penalty saturates brushed 8520 motors.',
          'By exporting calibrated inertia tensors and STL visual/collision meshes in strict SI units (meters, kilograms, radians), MuJoCo becomes a live digital twin rather than a toy animation.',
        ],
      },
      {
        id: 'cae-to-mujoco-pipeline',
        heading: 'Injecting OpenFOAM & CalculiX Into MuJoCo',
        paragraphs: [
          'For the 8520 Micro Quadcopter, CalculiX modal analysis confirmed the first 8 structural modes sit between 617.5 Hz and 641.4 Hz with < 0.02% PLA yield stress under a 10G landing shock.',
          'Meanwhile, OpenFOAM steady-state CFD measured body drag (0.1113 N at 8 m/s, CdA = 0.00289 m²) and 4.3% ducted hover downwash loss. Plugging those exact aerodynamic coefficients into the MuJoCo SimPlugin makes wind-gust rejection (5.5 m/s) and 1.5 m drop-recovery tests genuinely predictive.',
        ],
        table: {
          headers: ['Solver', 'Check', 'Measured Value'],
          rows: [
            ['CalculiX FEM', '10G Landing Stress', '< 0.02% PLA yield strength'],
            ['CalculiX FEM', 'First 8 Vibration Modes', '617.5 – 641.4 Hz'],
            ['OpenFOAM CFD', 'Body Drag @ 8 m/s', '0.1113 N (CdA 0.00289 m²)'],
            ['OpenFOAM CFD', 'Hover Downwash Loss', '4.3% thrust penalty'],
          ],
        },
        code: {
          language: 'yaml',
          filename: '.github/workflows/deploy-pages.yml',
          snippet: `# Every simulator compiles statically to GitHub Pages
- name: Assemble static MuJoCo WASM bundle
  run: |
    mkdir -p _site/meshes
    cp web/index.html web/app.js _site/
    cp simulation/robot.xml simulation/scene.xml _site/
    cp simulation/meshes/*.stl _site/meshes/`,
        },
      },
    ],
  },
  {
    slug: 'building-nl-to-sql-assistant',
    title: 'Building a Schema-Grounded NL-to-SQL Assistant in Python',
    subtitle:
      'Notes on schema context injection, read-only execution boundaries, and readable result presentation in SQL Chat Bot.',
    date: '2024-06-18',
    readTime: '5 min read',
    category: 'Software',
    tags: ['Python', 'SQL', 'AI Tooling'],
    relatedProjectSlug: 'sql-chat-bot',
    sections: [
      {
        id: 'schema-grounding',
        heading: 'Grounding Queries in Live Schema Metadata',
        paragraphs: [
          'Unconstrained natural-language-to-SQL generation fails fast when column names are guessed. Injecting exact table schemas, foreign key relationships, and sample row types before inference keeps generated SQL deterministic.',
          'Always surfacing both the synthesized SQL query and the returned dataset lets engineers inspect edge cases immediately instead of treating the assistant as an opaque black box.',
        ],
      },
    ],
  },
];
