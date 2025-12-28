package com.mmst.machineservice.repository;

import com.mmst.machineservice.model.Machine;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface MachineRepository extends JpaRepository<Machine, UUID> {
}
