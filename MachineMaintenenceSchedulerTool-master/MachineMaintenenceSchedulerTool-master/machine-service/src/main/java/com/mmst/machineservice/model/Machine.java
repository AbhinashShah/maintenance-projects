package com.mmst.machineservice.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "machines")
@Getter
@Builder
@AllArgsConstructor
public class Machine {

    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;

    private String name;
    private String location;

    private LocalDate lastMaintenanceDate;
    private int maintenanceIntervalDays;

    private String status; // RUNNING, STOPPED, MAINTENANCE

    public Machine() {

    }
}
