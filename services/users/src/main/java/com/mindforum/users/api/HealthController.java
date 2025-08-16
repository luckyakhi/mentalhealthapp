package com.mindforum.users.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HealthController {
  @GetMapping("/api/health")
  public Map<String,Object> health() {
    return Map.of("service","users","status","ok");
  }
}
