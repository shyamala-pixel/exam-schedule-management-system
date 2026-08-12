package com.example.examschedulemanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.examschedulemanagement.entity.ExamSchedule;

public interface ExamScheduleRepository
        extends JpaRepository<ExamSchedule, Integer> {

}