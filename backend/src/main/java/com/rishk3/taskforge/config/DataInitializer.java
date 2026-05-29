package com.rishk3.taskforge.config;

import com.rishk3.taskforge.model.Task;
import com.rishk3.taskforge.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedTasks(TaskRepository repo) {
        return args -> {
            if (repo.count() > 0) return;

            repo.save(task("Set up CI/CD pipeline", "Configure GitHub Actions for automated build and deploy", "TODO", "HIGH", "Rishikesh"));
            repo.save(task("Design database schema", "Plan entity relationships for the task module", "TODO", "CRITICAL", "Rishikesh"));
            repo.save(task("Write unit tests", "Add JUnit tests for TaskController and TaskService", "TODO", "MEDIUM", null));

            repo.save(task("Build REST API endpoints", "Implement CRUD operations for tasks", "IN_PROGRESS", "HIGH", "Rishikesh"));
            repo.save(task("Create Kanban board UI", "Drag-and-drop board with four columns", "IN_PROGRESS", "CRITICAL", "Rishikesh"));

            repo.save(task("Code review: auth module", "Review PR #12 for security best practices", "REVIEW", "HIGH", "Rishikesh"));
            repo.save(task("Update API documentation", "Sync Swagger docs with latest endpoints", "REVIEW", "MEDIUM", null));

            repo.save(task("Project scaffolding", "Initialize Spring Boot backend and React frontend", "DONE", "HIGH", "Rishikesh"));
            repo.save(task("Configure H2 database", "Set up in-memory DB for development", "DONE", "MEDIUM", "Rishikesh"));
        };
    }

    private Task task(String title, String description, String status, String priority, String assignee) {
        Task t = new Task();
        t.setTitle(title);
        t.setDescription(description);
        t.setStatus(status);
        t.setPriority(priority);
        t.setAssignee(assignee);
        return t;
    }
}
