package com.rishk3.taskforge.repository;

import com.rishk3.taskforge.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatus(String status);
    List<Task> findByAssignee(String assignee);
    List<Task> findByPriority(String priority);
}
