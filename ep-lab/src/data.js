export const PATIENTS = [
  { id: "PT-2026-041", name: "M. Okonkwo", age: 68, time: "09:00", fo: 3.2, sa: 72, la: 44, prior: false, afib: "Persistent", bmi: 29 },
  { id: "PT-2026-042", name: "L. Beaumont", age: 55, time: "11:30", fo: 1.8, sa: 65, la: 38, prior: false, afib: "Paroxysmal", bmi: 24 },
  { id: "PT-2026-043", name: "R. Singh", age: 74, time: "14:00", fo: 4.8, sa: 95, la: 58, prior: true, afib: "Persistent", bmi: 33 },
];

export const STEPS = [
  { key: "prep",     label: "PT prep / intubation", avgA: 17.6, avgB: 21.6, avgC: 16.8 },
  { key: "access",   label: "Access",                avgA: 5.3,  avgB: 5.6,  avgC: 4.7  },
  { key: "tsp",      label: "TSP",                   avgA: 4.2,  avgB: 7.2,  avgC: 3.5  },
  { key: "premap",   label: "Pre-map",               avgA: 1.3,  avgB: 3.0,  avgC: 1.4  },
  { key: "ablation", label: "Ablation",              avgA: 21.0, avgB: 27.8, avgC: 22.9 },
  { key: "verify",   label: "Verification",          avgA: 5.0,  avgB: 5.0,  avgC: 5.0  },
  { key: "removal",  label: "Cath removal",          avgA: 4.0,  avgB: 4.0,  avgC: 4.0  },
  { key: "postcare", label: "Post-care",             avgA: 13.6, avgB: 15.9, avgC: 14.9 },
];

export const CASE_DATA = [
  { case: 1,  physician: "A", date: "2025-01-13", prep: 19, access: 6,  tsp: 10, premap: 2, ablation: 28, caseTime: 50,  ptInOut: 92,  note: null },
  { case: 2,  physician: "A", date: "2025-01-14", prep: 24, access: 3,  tsp: 7,  premap: 2, ablation: 25, caseTime: 47,  ptInOut: 86,  note: null },
  { case: 3,  physician: "A", date: "2025-01-14", prep: 22, access: 5,  tsp: 12, premap: 2, ablation: 41, caseTime: 37,  ptInOut: 94,  note: null },
  { case: 4,  physician: "B", date: "2025-01-20", prep: 48, access: 5,  tsp: 37, premap: 2, ablation: 41, caseTime: 91,  ptInOut: 164, note: null },
  { case: 5,  physician: "B", date: "2025-01-20", prep: 25, access: 5,  tsp: 16, premap: 2, ablation: 33, caseTime: 49,  ptInOut: 98,  note: null },
  { case: 6,  physician: "B", date: "2025-02-05", prep: 25, access: 6,  tsp: 25, premap: 3, ablation: 42, caseTime: 89,  ptInOut: 120, note: null },
  { case: 7,  physician: "A", date: "2025-02-18", prep: 26, access: 5,  tsp: 7,  premap: 1, ablation: 19, caseTime: 35,  ptInOut: 80,  note: null },
  { case: 8,  physician: "A", date: "2025-02-18", prep: 17, access: 7,  tsp: 18, premap: 2, ablation: 16, caseTime: 47,  ptInOut: 80,  note: null },
  { case: 9,  physician: "A", date: "2025-02-18", prep: 17, access: 5,  tsp: 8,  premap: 2, ablation: 15, caseTime: 30,  ptInOut: 67,  note: null },
  { case: 10, physician: "A", date: "2025-02-18", prep: 16, access: 7,  tsp: 7,  premap: 1, ablation: 15, caseTime: 24,  ptInOut: 62,  note: null },
  { case: 12, physician: "B", date: "2025-03-04", prep: 21, access: 5,  tsp: 8,  premap: 1, ablation: 26, caseTime: 44,  ptInOut: 91,  note: null },
  { case: 13, physician: "B", date: "2025-03-04", prep: 22, access: 4,  tsp: 9,  premap: 3, ablation: 21, caseTime: 50,  ptInOut: 90,  note: null },
  { case: 16, physician: "B", date: "2025-04-01", prep: 25, access: 5,  tsp: 6,  premap: 1, ablation: 30, caseTime: 46,  ptInOut: 96,  note: null },
  { case: 38, physician: "B", date: "2025-05-20", prep: 21, access: 7,  tsp: 9,  premap: 3, ablation: 31, caseTime: 78,  ptInOut: 121, note: "Dr. D" },
  { case: 40, physician: "B", date: "2025-05-27", prep: 40, access: 8,  tsp: 13, premap: 3, ablation: 60, caseTime: 69,  ptInOut: 133, note: "CTI" },
  { case: 56, physician: "B", date: "2025-06-17", prep: 22, access: 7,  tsp: 7,  premap: 3, ablation: 29, caseTime: 69,  ptInOut: 116, note: "CTI" },
  { case: 57, physician: "B", date: "2025-06-17", prep: 22, access: 6,  tsp: 8,  premap: 4, ablation: 95, caseTime: 159, ptInOut: 204, note: "AAFL, PST BOX" },
  { case: 77, physician: "C", date: "2025-07-21", prep: 17, access: 5,  tsp: 4,  premap: 2, ablation: 28, caseTime: 46,  ptInOut: 85,  note: null },
  { case: 83, physician: "B", date: "2025-07-28", prep: 30, access: 11, tsp: 7,  premap: 48, ablation: 46, caseTime: 75, ptInOut: 134, note: null },
  { case: 88, physician: "B", date: "2025-07-29", prep: 15, access: 4,  tsp: 22, premap: 3, ablation: 32, caseTime: 81,  ptInOut: 112, note: "CTI" },
  { case: 89, physician: "B", date: "2025-07-29", prep: 38, access: 3,  tsp: 4,  premap: 2, ablation: 28, caseTime: 43,  ptInOut: 96,  note: "PST BOX, SVC" },
  { case: 90, physician: "C", date: "2025-08-05", prep: 17, access: 5,  tsp: 2,  premap: 1, ablation: 12, caseTime: 83,  ptInOut: 103, note: "TROUBLESHOOT" },
  { case: 100, physician: "B", date: "2025-08-18", prep: 30, access: 10, tsp: 4, premap: 2, ablation: 31, caseTime: 90,  ptInOut: 155, note: null },
  { case: 113, physician: "A", date: "2025-09-02", prep: 20, access: 4,  tsp: 3,  premap: 1, ablation: 18, caseTime: 29,  ptInOut: 67,  note: null },
  { case: 121, physician: "A", date: "2025-09-09", prep: 15, access: 4,  tsp: 3,  premap: 2, ablation: 26, caseTime: 37,  ptInOut: 66,  note: "BOX" },
  { case: 127, physician: "C", date: "2025-09-16", prep: 13, access: 5,  tsp: 5,  premap: 2, ablation: 22, caseTime: 50,  ptInOut: 83,  note: null },
  { case: 134, physician: "A", date: "2025-09-30", prep: 15, access: 10, tsp: 5,  premap: 1, ablation: 21, caseTime: 35,  ptInOut: 73,  note: null },
  { case: 143, physician: "A", date: "2025-10-07", prep: 23, access: 4,  tsp: 2,  premap: 1, ablation: 19, caseTime: 31,  ptInOut: 68,  note: null },
  { case: 150, physician: "A", date: "2025-10-08", prep: 23, access: 5,  tsp: 3,  premap: 1, ablation: 30, caseTime: 41,  ptInOut: 81,  note: "BOX" },
];

export const FLAGGED_CASES = [
  { case: 57,  physician: "B", flag: "AAFL + PST BOX", caseTime: 159, tsp: 8,  severity: "red"   },
  { case: 4,   physician: "B", flag: "TSP outlier",    caseTime: 91,  tsp: 37, severity: "red"   },
  { case: 88,  physician: "B", flag: "CTI",            caseTime: 81,  tsp: 22, severity: "amber" },
  { case: 83,  physician: "B", flag: "PRE-MAP anomaly",caseTime: 75,  tsp: 7,  severity: "amber" },
  { case: 90,  physician: "C", flag: "Troubleshoot",   caseTime: 83,  tsp: 2,  severity: "amber" },
  { case: 56,  physician: "B", flag: "CTI",            caseTime: 69,  tsp: 7,  severity: "amber" },
];

export const SCATTER_DATA = {
  A: [
    {x:28,y:31},{x:35,y:33},{x:42,y:37},{x:55,y:45},{x:30,y:28},
    {x:38,y:35},{x:22,y:27},{x:48,y:40},{x:33,y:30},{x:26,y:29},
  ],
  B: [
    {x:45,y:49},{x:60,y:65},{x:78,y:91},{x:35,y:39},{x:50,y:55},
    {x:88,y:110},{x:40,y:43},{x:30,y:38},{x:70,y:80},{x:55,y:62},
  ],
  C: [
    {x:30,y:32},{x:42,y:40},{x:55,y:44},{x:35,y:37},{x:48,y:42},
  ],
};

export const AUDIO_BAR_DATA = [
  {h:15,t:"n"},{h:20,t:"n"},{h:18,t:"n"},{h:25,t:"n"},
  {h:60,t:"f"},{h:55,t:"f"},{h:30,t:"n"},{h:22,t:"n"},
  {h:18,t:"n"},{h:16,t:"n"},{h:20,t:"n"},{h:24,t:"n"},
  {h:80,t:"a"},{h:65,t:"f"},{h:30,t:"n"},{h:25,t:"n"},
  {h:20,t:"n"},{h:18,t:"n"},{h:22,t:"n"},{h:95,t:"a"},
  {h:70,t:"f"},{h:30,t:"n"},{h:25,t:"n"},{h:20,t:"n"},
];
