 package com.example.stayhub.service;

import org.springframework.stereotype.Service;

import com.example.stayhub.model.User;
import com.example.stayhub.repository.UserRepository;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Constructor Injection (Recommended)
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ Get all users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // ✅ Get user by ID
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    // ✅ Save or update user
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // ✅ Get user by Email
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

     // ✅ Delete user by ID
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
