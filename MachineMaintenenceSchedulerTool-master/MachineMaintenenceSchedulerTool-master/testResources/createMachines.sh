# Machine 1
grpcurl -plaintext -d '{
  "name": "Lathe-1",
  "location": "Plant A",
  "status": "RUNNING",
  "maintenanceIntervalDays": 30,
  "lastMaintenanceDate": "2025-12-01"
}' localhost:9090 MachineService/CreateMachine

# Machine 2
grpcurl -plaintext -d '{
  "name": "Drill-2",
  "location": "Plant B",
  "status": "STOPPED",
  "maintenanceIntervalDays": 45,
  "lastMaintenanceDate": "2025-11-20"
}' localhost:9090 MachineService/CreateMachine

# Machine 3
grpcurl -plaintext -d '{
  "name": "CNC-3",
  "location": "Plant C",
  "status": "MAINTENANCE",
  "maintenanceIntervalDays": 60,
  "lastMaintenanceDate": "2025-11-15"
}' localhost:9090 MachineService/CreateMachine
