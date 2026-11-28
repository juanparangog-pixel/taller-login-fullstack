package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @GetMapping("/ping")
    public String ping() {
        return "ok";
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginData) {
        if ("estudiante@u.com".equals(loginData.getEmail())
                && "1234".equals(loginData.getPassword())) {
            return ResponseEntity.ok("{\"status\": \"ok\"}");
        }
        return ResponseEntity.status(401).body("{\"error\": \"No autorizado\"}");
    }
}