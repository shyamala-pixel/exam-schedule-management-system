package com.example.examschedulemanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.examschedulemanagement.entity.ExamSchedule;
import com.example.examschedulemanagement.repository.ExamScheduleRepository;

@Service
public class ExamScheduleService {

    private final ExamScheduleRepository repository;

    public ExamScheduleService(ExamScheduleRepository repository) {
        this.repository = repository;
    }

    // Add Exam
    public ExamSchedule createSchedule(ExamSchedule schedule) {
        return repository.save(schedule);
    }

    // View All Exams
    public List<ExamSchedule> getAllSchedules() {
        return repository.findAll();
    }

    // View Exam by ID
    public ExamSchedule getScheduleById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    // Update Exam
    public ExamSchedule updateSchedule(Integer id, ExamSchedule schedule) {

        ExamSchedule existing = repository.findById(id).orElse(null);

        if (existing != null) {

            existing.setSubject(schedule.getSubject());
            existing.setExamDate(schedule.getExamDate());
            existing.setExamTime(schedule.getExamTime());
            existing.setRoom(schedule.getRoom());

            return repository.save(existing);
        }

        return null;
    }

    // Delete Exam
    public void deleteSchedule(Integer id) {
        repository.deleteById(id);
    }
}