package com.digitalwallet.service;

import com.digitalwallet.dto.response.UserResponse;
import com.digitalwallet.entity.User;
import com.digitalwallet.exception.ResourceNotFoundException;
import com.digitalwallet.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserResponse getUserProfile(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return UserResponse.fromUser(user);
    }

    @Transactional
    public UserResponse updateProfile(String userId, String fullName, String phoneNumber) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (fullName != null && !fullName.isBlank()) {
            user.setFullName(fullName);
        }

        if (phoneNumber != null && !phoneNumber.isBlank()) {
            if (!phoneNumber.equals(user.getPhoneNumber()) && 
                userRepository.existsByPhoneNumber(phoneNumber)) {
                throw new IllegalArgumentException("Phone number already in use");
            }
            user.setPhoneNumber(phoneNumber);
        }

        user = userRepository.save(user);
        return UserResponse.fromUser(user);
    }
}
