package com.mmst.maintenanceservice.repository;

import com.mmst.maintenanceservice.model.MaintenanceTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface MaintenanceTaskRepository extends JpaRepository<MaintenanceTask, UUID> {
    List<MaintenanceTask> findByScheduledDateAfter(LocalDate date);
}
