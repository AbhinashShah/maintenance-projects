package com.mmst.apigateway.controller;

import com.factory.grpc.machine.MachineRequest;
import com.factory.grpc.machine.MachineServiceGrpc;
import com.factory.grpc.machine.MachineStatus;
import io.grpc.ManagedChannel;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MachineController {

    private final MachineServiceGrpc.MachineServiceBlockingStub stub;

    public MachineController(ManagedChannel machineChannel) {
        this.stub = MachineServiceGrpc.newBlockingStub(machineChannel);
    }

    @GetMapping("/machines")
    public MachineStatus listMachines() {
        MachineRequest request = MachineRequest.newBuilder().build();
        return stub.getMachineStatus(request);
    }
}
