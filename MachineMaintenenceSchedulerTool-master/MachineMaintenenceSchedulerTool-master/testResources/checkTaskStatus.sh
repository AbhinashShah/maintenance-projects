grpcurl -plaintext -d '{
  "taskId": "6b0903b5-0a8b-4148-95fc-28fb956afa1d"
}' localhost:9091 MaintenanceService/GetTaskStatus

grpcurl -plaintext -d '{
  "taskId": "117aa065-1916-454f-92a5-56e154aeb8df"
}' localhost:9091 MaintenanceService/GetTaskStatus

grpcurl -plaintext -d '{
  "taskId": "acba790a-9c58-4dde-a556-0f069b19d159"
}' localhost:9091 MaintenanceService/GetTaskStatus
