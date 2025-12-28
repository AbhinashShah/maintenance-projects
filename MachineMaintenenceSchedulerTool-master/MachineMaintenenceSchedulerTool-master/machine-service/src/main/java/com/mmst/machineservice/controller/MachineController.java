package com.mmst.machineservice.controller;

import com.mmst.machineservice.model.Machine;
import com.mmst.machineservice.repository.MachineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/machines")
@RequiredArgsConstructor
public class MachineController {

    private final MachineRepository repo;

    @PostMapping
    public Machine create(@RequestBody Machine m) {
        return repo.save(m);
    }

    @GetMapping("/{id}")
    public Machine get(@PathVariable UUID id) {
        return repo.findById(id).orElseThrow();
    }
}
