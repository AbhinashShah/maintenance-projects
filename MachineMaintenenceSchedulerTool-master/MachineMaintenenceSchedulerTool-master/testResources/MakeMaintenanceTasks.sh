# Task 1 for Machine 1
grpcurl -plaintext -d '{
  "machineId": "45707029-1970-444a-a977-e36b946537f3",
  "description": "Oil Change",
  "scheduledDate": "2025-12-28"
}' localhost:9091 MaintenanceService/ScheduleMaintenance

# Task 2 for Machine 2
grpcurl -plaintext -d '{
  "machineId": "5ef2c433-ba3e-40f9-98fd-f16b7305230d",
  "description": "Filter Replacement",
  "scheduledDate": "2025-12-30"
}' localhost:9091 MaintenanceService/ScheduleMaintenance

# Task 3 for Machine 3
grpcurl -plaintext -d '{
  "machineId": "af8a66b8-ea29-45b8-930c-7940b1280219",
  "description": "Calibration",
  "scheduledDate": "2025-12-29"
}' localhost:9091 MaintenanceService/ScheduleMaintenance


#  "taskId": "6b0903b5-0a8b-4148-95fc-28fb956afa1d",
#  "taskId": "117aa065-1916-454f-92a5-56e154aeb8df",
#  "taskId": "acba790a-9c58-4dde-a556-0f069b19d159",
