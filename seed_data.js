
const fakeInspections = [
  {
    EquipNumber: "EQ-001",
    EquipmentName: "Main Hoist Crane",
    AreaName: "Drill Floor",
    LocationName: "Zone A",
    SerialNo: "SN-99821-X",
    CheckListNo: "CL-DF-01",
    InspectorName: "John Doe",
    DateInspected: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    FasteningMethod: "Bolts & Nuts",
    SecFastMethod: "Safety Wire",
    Control: "Visual Inspection",
    Status: "PASS",
    RiskName: "High",
    Observation: "Good condition. No signs of wear.",
    Comments: "Standard quarterly check.",
  },
  {
    EquipNumber: "EQ-002",
    EquipmentName: "Derrick Ladder",
    AreaName: "Derrick",
    LocationName: "Level 2",
    SerialNo: "SN-LAD-05",
    CheckListNo: "CL-DK-02",
    InspectorName: "John Doe",
    DateInspected: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    FasteningMethod: "Welded",
    SecFastMethod: "None",
    Control: "NDT",
    Status: "FAIL",
    RiskName: "Critical",
    Observation: "Corrosion detected on the 3rd rung.",
    Comments: "Requires immediate replacement. Area cordoned off.",
  },
  {
    EquipNumber: "EQ-003",
    EquipmentName: "Shale Shaker Motor",
    AreaName: "Mud Room",
    LocationName: "Zone B",
    SerialNo: "SN-MR-88",
    CheckListNo: "CL-MR-03",
    InspectorName: "Sarah Smith",
    DateInspected: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    FasteningMethod: "Base Plate Bolts",
    SecFastMethod: "Lock Washers",
    Control: "Vibration Analysis",
    Status: "PASS",
    RiskName: "Medium",
    Observation: "Vibration within normal limits.",
  },
  {
    EquipNumber: "EQ-004",
    EquipmentName: "Top Drive System",
    AreaName: "Drill Floor",
    LocationName: "Zone A",
    SerialNo: "TDS-4500",
    CheckListNo: "CL-DF-04",
    InspectorName: "Sarah Smith",
    DateInspected: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString(),
    FasteningMethod: "Heavy Duty Bolts",
    SecFastMethod: "Safety Pins",
    Control: "Visual & Load Test",
    Status: "PENDING",
    RiskName: "Critical",
    Observation: "Awaiting load test certification from 3rd party.",
  },
  {
    EquipNumber: "EQ-005",
    EquipmentName: "BOP Stack Panel",
    AreaName: "Subsea",
    LocationName: "Moonpool",
    SerialNo: "BOP-8899",
    CheckListNo: "CL-SS-01",
    InspectorName: "David Chen",
    DateInspected: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
    FasteningMethod: "Hydraulic Clamps",
    SecFastMethod: "Backup Pins",
    Control: "Pressure Test",
    Status: "PASS",
    RiskName: "High",
    Observation: "Pressure held perfectly for 30 minutes.",
  }
];

async function seedData() {
  try {
    console.log("Seeding inspections to http://localhost:5000/api/seed-inspections...");
    const res = await fetch("http://localhost:5000/api/seed-inspections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(fakeInspections)
    });
    
    const data = await res.json();
    console.log("Response:", data);
  } catch (err) {
    console.error("Error:", err);
  }
}

seedData();
