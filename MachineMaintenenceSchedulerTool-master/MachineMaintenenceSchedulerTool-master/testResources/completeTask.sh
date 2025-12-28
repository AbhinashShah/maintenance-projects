grpcurl -plaintext -d '{
  "taskId": "6b0903b5-0a8b-4148-95fc-28fb956afa1d"
}' localhost:9091 MaintenanceService/CompleteTask
