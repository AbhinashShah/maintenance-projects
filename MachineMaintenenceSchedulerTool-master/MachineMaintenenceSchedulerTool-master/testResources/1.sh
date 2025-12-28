# run from project root only
grpcurl -plaintext -d '{"machineId":"b5656b79-094f-4012-8d89-06e61dccf616"}' localhost:9090 MachineService/GetMachineStatus
