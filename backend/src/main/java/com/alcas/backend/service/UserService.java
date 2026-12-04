package com.alcas.backend.service;

import com.alcas.backend.entity.User;
import com.alcas.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Optional<User> findById(Integer id) {
        return userRepository.findById(id);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    /**
     * Resolve a plain username (no @) to a full email for student login.
     * e.g. "nurul_maizatul_h" → "nurul_maizatul_h@soc.uum.edu.my"
     */
    public Optional<String> resolveStudentEmail(String username) {
        return userRepository.findStudentByUsernamePrefix(username.toLowerCase().trim())
                .map(User::getEmail);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public void deleteById(Integer id) {
        userRepository.deleteById(id);
    }
}
