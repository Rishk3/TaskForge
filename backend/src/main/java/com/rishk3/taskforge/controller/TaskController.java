package com.rishk3.taskforge.controller;

import com.rishk3.taskforge.model.Task;
import com.rishk3.taskforge.repository.TaskRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    private static final List<String> STATUS_ORDER = List.of("TODO", "IN_PROGRESS", "REVIEW", "DONE");

    private final TaskRepository repository;

    public TaskController(TaskRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Task> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<Task> create(@RequestBody Task task) {
        return ResponseEntity.ok(repository.save(task));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> update(@PathVariable Long id, @RequestBody Task task) {
        return repository.findById(id).map(existing -> {
            existing.setTitle(task.getTitle());
            existing.setDescription(task.getDescription());
            existing.setPriority(task.getPriority());
            existing.setAssignee(task.getAssignee());
            existing.setStatus(task.getStatus());
            return ResponseEntity.ok(repository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return repository.findById(id).map(task -> {
            String currentStatus = task.getStatus();
            String newStatus = body.get("status");
            int currentIdx = STATUS_ORDER.indexOf(currentStatus);
            int newIdx = STATUS_ORDER.indexOf(newStatus);

            if (currentIdx == -1 || newIdx == -1) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid status: " + newStatus));
            }

            int diff = newIdx - currentIdx;
            if (diff != 1 && diff != -1) {
                String direction = diff > 0 ? "forward" : "backward";
                String expected = diff > 0
                        ? STATUS_ORDER.get(currentIdx + 1)
                        : STATUS_ORDER.get(currentIdx - 1);
                return ResponseEntity.badRequest().body(Map.of(
                        "error",
                        String.format(
                                "Cannot move from '%s' to '%s'. Tasks must follow sequential flow. Next allowed step %s is '%s'.",
                                currentStatus.replace("_", " "), newStatus.replace("_", " "),
                                direction, expected.replace("_", " "))));
            }

            task.setStatus(newStatus);
            return ResponseEntity.ok(repository.save(task));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
