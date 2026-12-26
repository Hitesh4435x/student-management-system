package com.example.student.controller;

import com.example.student.entity.Student;
import com.example.student.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5174")
@RestController
@RequestMapping("/student")
public class StudentController {

    @Autowired
    private StudentService studentService;


    // ADD STUDENT + IMAGE
    @PostMapping(consumes = "multipart/form-data")
    public Student saveStudent(
            @RequestParam("name") String name,
            @RequestParam("course") String course,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("department") String department,
            @RequestParam("address") String address,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {

        Student student = new Student();

        student.setName(name);
        student.setCourse(course);
        student.setEmail(email);
        student.setPhone(phone);
        student.setDepartment(department);
        student.setAddress(address);

        return studentService.saveStudent(student, image);
    }


    // GET ALL STUDENTS
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }


    // DELETE STUDENT
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Long id) {

        studentService.deleteStudent(id);

        return "Student deleted successfully";
    }


    // UPDATE STUDENT
    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable Long id,
            @RequestBody Student student) {

        return studentService.updateStudent(id, student);
    }
}