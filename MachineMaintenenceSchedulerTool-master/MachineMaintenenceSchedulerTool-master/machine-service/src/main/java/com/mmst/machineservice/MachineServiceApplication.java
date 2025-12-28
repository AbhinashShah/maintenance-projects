package com.mmst.machineservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;

@SpringBootApplication
@EntityScan("com.mmst.machineservice.model")
public class MachineServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(MachineServiceApplication.class, args);
    }

}
