package com.example.student.service;

import com.example.student.entity.Student;
import com.example.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;


    // ADD STUDENT + IMAGE
    public Student saveStudent(Student student, MultipartFile image) {

        if (image != null && !image.isEmpty()) {

            try {

                // Create uploads folder
                Path uploadPath = Paths.get("uploads");

                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                // Create unique file name
                String originalFileName = image.getOriginalFilename();

                String fileName =
                        UUID.randomUUID() + "_" + originalFileName;

                // Save image
                Path filePath = uploadPath.resolve(fileName);

                Files.copy(image.getInputStream(), filePath);

                // Save file name in database
                student.setImage(fileName);

            } catch (IOException e) {

                throw new RuntimeException(
                        "Could not save student image", e
                );
            }
        }

        return studentRepository.save(student);
    }


    // GET ALL STUDENTS
    public List<Student> getAllStudents() {

        return studentRepository.findAll();
    }


    // DELETE STUDENT
    public void deleteStudent(Long id) {

        studentRepository.deleteById(id);
    }


    // UPDATE STUDENT
    public Student updateStudent(Long id, Student student) {

        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException("Student not found")
                );

        existingStudent.setName(student.getName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setCourse(student.getCourse());
        existingStudent.setDepartment(student.getDepartment());
        existingStudent.setAddress(student.getAddress());
        existingStudent.setPhone(student.getPhone());

        return studentRepository.save(existingStudent);
    }
}