package com.mmst.maintenanceservice.grpc;

import com.mmst.maintenanceservice.model.MaintenanceTask;
import com.mmst.maintenanceservice.repository.MaintenanceTaskRepository;
import io.grpc.stub.StreamObserver;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.grpc.server.service.GrpcService;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@GrpcService
@RequiredArgsConstructor
@Slf4j
public class MaintenanceGrpcService extends MaintenanceServiceGrpc.MaintenanceServiceImplBase {

    private final MaintenanceTaskRepository repo;

    @Override
    public void scheduleMaintenance(ScheduleRequest request, StreamObserver<MaintenanceResponse> responseObserver) {
        MaintenanceTask task = new MaintenanceTask();
        task.setMachineId(UUID.fromString(request.getMachineId()));
        task.setScheduledDate(LocalDate.parse(request.getScheduledDate()));
        task.setStatus("SCHEDULED");

        repo.save(task);

        responseObserver.onNext(MaintenanceResponse.newBuilder()
                .setTaskId(task.getId().toString())
                .setMachineId(task.getMachineId().toString())
                .setStatus(task.getStatus())
                .setScheduledDate(task.getScheduledDate().toString())
                .build()
        );
        responseObserver.onCompleted();
    }

    @Override
    public void getTaskStatus(TaskRequest request, StreamObserver<MaintenanceResponse> responseObserver) {
        MaintenanceTask task = repo.findById(UUID.fromString(request.getTaskId())).orElseThrow();

        responseObserver.onNext(MaintenanceResponse.newBuilder()
                .setTaskId(task.getId().toString())
                .setMachineId(task.getMachineId().toString())
                .setStatus(task.getStatus())
                .setScheduledDate(task.getScheduledDate().toString())
                .setCompletedDate(task.getCompletedDate() != null ? task.getCompletedDate().toString() : "")
                .build()
        );
        responseObserver.onCompleted();
    }

    @Override
    public void completeTask(TaskRequest request, StreamObserver<MaintenanceResponse> responseObserver) {
        MaintenanceTask task = repo.findById(UUID.fromString(request.getTaskId())).orElseThrow();
        task.setCompletedDate(LocalDate.now());
        task.setStatus("COMPLETED");

        repo.save(task);

        responseObserver.onNext(MaintenanceResponse.newBuilder()
                .setTaskId(task.getId().toString())
                .setMachineId(task.getMachineId().toString())
                .setStatus(task.getStatus())
                .setScheduledDate(task.getScheduledDate().toString())
                .setCompletedDate(task.getCompletedDate().toString())
                .build()
        );
        responseObserver.onCompleted();
    }

    @Override
    public void getUpcomingTasks(UpcomingTasksRequest request, StreamObserver<UpcomingTasksResponse> responseObserver) {
        List<MaintenanceTask> tasks = repo.findByScheduledDateAfter(LocalDate.parse(request.getFromDate()));

        UpcomingTasksResponse.Builder responseBuilder = UpcomingTasksResponse.newBuilder();

        for(MaintenanceTask task : tasks) {
            responseBuilder.addTasks(
                    MaintenanceResponse.newBuilder()
                            .setTaskId(task.getId().toString())
                            .setMachineId(task.getMachineId().toString())
                            .setStatus(task.getStatus())
                            .setScheduledDate(task.getScheduledDate().toString())
                            .setCompletedDate(task.getCompletedDate() != null ? task.getCompletedDate().toString() : "")
                            .build()
            );
        }

        responseObserver.onNext(responseBuilder.build());
        responseObserver.onCompleted();
    }
}
