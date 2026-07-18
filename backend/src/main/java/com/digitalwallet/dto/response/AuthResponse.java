package com.digitalwallet.dto.response;

import com.digitalwallet.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    private String userId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private Boolean isVerified;
    private String role;
    
    public static AuthResponse fromUser(User user, String token, String refreshToken) {
        return new AuthResponse(
            token,
            refreshToken,
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getPhoneNumber(),
            user.getIsVerified(),
            user.getRole().name()
        );
    }
}
