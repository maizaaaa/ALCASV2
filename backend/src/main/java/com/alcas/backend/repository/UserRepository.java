package com.alcas.backend.repository;

import com.alcas.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(User.Role role);

    Optional<User> findFirstByRole(User.Role role);

    // Find a STUDENT user whose email starts with "username@" (username login support)
    @Query("SELECT u FROM User u WHERE u.role = 'STUDENT' AND u.email LIKE CONCAT(:username, '@%')")
    Optional<User> findStudentByUsernamePrefix(@Param("username") String username);
}
