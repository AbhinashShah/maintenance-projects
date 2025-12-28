package com.mmst.apigateway.controller;

import com.mmst.maintenanceservice.grpc.MaintenanceServiceGrpc;
import com.mmst.maintenanceservice.grpc.UpcomingTasksRequest;
import com.mmst.maintenanceservice.grpc.UpcomingTasksResponse;
import io.grpc.ManagedChannel;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MaintenanceController {

    private final MaintenanceServiceGrpc.MaintenanceServiceBlockingStub stub;

    public MaintenanceController(ManagedChannel maintenanceChannel) {
        this.stub = MaintenanceServiceGrpc.newBlockingStub(maintenanceChannel);
    }

    @GetMapping("/maintenance/upcoming")
    public UpcomingTasksResponse getUpcomingTasks(@RequestParam String fromDate) {
        UpcomingTasksRequest request = UpcomingTasksRequest.newBuilder()
                .setFromDate(fromDate)
                .build();
        return stub.getUpcomingTasks(request);
    }
}
