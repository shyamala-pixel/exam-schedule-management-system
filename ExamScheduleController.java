package com.example.examschedulemanagement.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.examschedulemanagement.entity.ExamSchedule;
import com.example.examschedulemanagement.service.ExamScheduleService;

@RestController
@RequestMapping("/schedules")
@CrossOrigin
public class ExamScheduleController {

    private final ExamScheduleService service;

    public ExamScheduleController(ExamScheduleService service) {
        this.service = service;
    }

    // Add Exam
    @PostMapping
    public ExamSchedule createSchedule(
            @RequestBody ExamSchedule schedule) {

        return service.createSchedule(schedule);
    }

    // View All Exams
    @GetMapping
    public List<ExamSchedule> getAllSchedules() {

        return service.getAllSchedules();
    }

    // View Exam by ID
    @GetMapping("/{id}")
    public ResponseEntity<ExamSchedule> getScheduleById(
            @PathVariable Integer id) {

        ExamSchedule schedule =
                service.getScheduleById(id);

        if (schedule == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(schedule);
    }

    // Update Exam
    @PutMapping("/{id}")
    public ResponseEntity<ExamSchedule> updateSchedule(
            @PathVariable Integer id,
            @RequestBody ExamSchedule schedule) {

        ExamSchedule updated =
                service.updateSchedule(id, schedule);

        if (updated == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updated);
    }

    // Delete Exam
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSchedule(
            @PathVariable Integer id) {

        service.deleteSchedule(id);

        return ResponseEntity.ok("Exam schedule deleted successfully");
    }
}
    