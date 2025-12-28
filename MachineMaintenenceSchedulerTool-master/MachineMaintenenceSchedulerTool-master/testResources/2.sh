grpcurl -plaintext \
  -d '{
    "name": "Lathe Machine",
    "location": "Plant A",
    "status": "RUNNING"
  }' \
  localhost:9090 MachineService/CreateMachine
