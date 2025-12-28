package com.mmst.machineservice.grpc;

import com.factory.grpc.machine.*;
import com.mmst.machineservice.model.Machine;
import com.mmst.machineservice.repository.MachineRepository;
import io.grpc.stub.StreamObserver;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.grpc.server.service.GrpcService;

import java.time.LocalDate;
import java.util.UUID;

@GrpcService
@RequiredArgsConstructor
@Slf4j
public class MachineGrpcService
        extends MachineServiceGrpc.MachineServiceImplBase {

    private final MachineRepository repo;

    @Override
    public void createMachine(
            CreateMachineRequest request,
            StreamObserver<CreateMachineResponse> responseObserver) {

        log.info("Creating machine: {}", request.getName());

        Machine machine = Machine.builder()
                .name(request.getName())
                .location(request.getLocation())
                .status(request.getStatus())
                .lastMaintenanceDate(LocalDate.parse(request.getLastMaintenanceDate()))
                .maintenanceIntervalDays(request.getMaintenanceIntervalDays())
                .build();

        Machine saved = repo.save(machine);

        responseObserver.onNext(
                CreateMachineResponse.newBuilder()
                        .setMachineId(saved.getId().toString())
                        .build()
        );
        responseObserver.onCompleted();
    }

    @Override
    public void getMachineStatus(
            MachineRequest request,
            StreamObserver<MachineStatus> responseObserver) {
        log.info("Machine ID: {}", request.getMachineId());
        System.out.println("Machine ID: " + request.getMachineId());

        Machine m = repo.findById(
                UUID.fromString(request.getMachineId())
        ).orElseThrow();

        responseObserver.onNext(
                MachineStatus.newBuilder()
                        .setMachineId(m.getId().toString())
                        .setStatus(m.getStatus())
                        .setLastMaintenanceDate(
                                m.getLastMaintenanceDate().toString()
                        )
                        .build()
        );
        responseObserver.onCompleted();
    }
}
