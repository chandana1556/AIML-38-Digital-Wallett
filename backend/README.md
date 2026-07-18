# Digital Wallet Backend API

Spring Boot 3 backend for AI Smart Digital Wallet application.

## Tech Stack

- Java 21
- Spring Boot 3.2.0
- Spring Security with JWT
- Spring Data JPA
- MySQL 8
- Maven
- Lombok

## Database Schema

### Tables
- `users` - User accounts
- `wallets` - Wallet information
- `transactions` - Transaction records
- `linked_cards` - Linked debit/credit cards
- `bank_accounts` - Linked bank accounts
- `budgets` - Budget planning
- `refresh_tokens` - JWT refresh tokens

## API Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123",
  "rememberMe": false
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer {access_token}
```

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

"{refresh_token}"
```

### User

#### Get Profile
```http
GET /api/users/profile
Authorization: Bearer {access_token}
```

#### Update Profile
```http
PUT /api/users/profile
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "fullName": "John Updated",
  "phoneNumber": "9876543211"
}
```

### Wallet

#### Get Balance
```http
GET /api/wallet/balance
Authorization: Bearer {access_token}
```

Response:
```json
{
  "availableBalance": 25000.00,
  "totalIncome": 40000.00,
  "totalExpense": 15000.00,
  "currency": "INR"
}
```

#### Get Wallet Details
```http
GET /api/wallet/details
Authorization: Bearer {access_token}
```

### Transactions

#### Send Money
```http
POST /api/transactions/send-money
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "receiverName": "Rahul Sharma",
  "receiverUpiId": "rahul@upi",
  "amount": 500.00,
  "note": "Payment for dinner"
}
```

#### Add Money
```http
POST /api/transactions/add-money
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "amount": 1000.00,
  "paymentMethod": "UPI",
  "paymentDetails": "john@upi"
}
```

#### Get Transaction History
```http
GET /api/transactions?page=0&size=20
Authorization: Bearer {access_token}
```

#### Search Transactions
```http
GET /api/transactions/search?keyword=Rahul&page=0&size=20
Authorization: Bearer {access_token}
```

### Budgets

#### Get All Budgets
```http
GET /api/budgets
Authorization: Bearer {access_token}
```

#### Get Budgets by Month
```http
GET /api/budgets/month/2026-07
Authorization: Bearer {access_token}
```

#### Create Budget
```http
POST /api/budgets
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "category": "Food & dining",
  "limitAmount": 5000.00,
  "month": "2026-07",
  "alertThreshold": 80
}
```

#### Update Budget
```http
PUT /api/budgets/{id}
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "category": "Food & dining",
  "limitAmount": 6000.00,
  "alertThreshold": 85
}
```

#### Delete Budget
```http
DELETE /api/budgets/{id}
Authorization: Bearer {access_token}
```

### AI Analytics

#### Analyze Expense
```http
POST /api/ai/analyze-expense
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "expenseName": "Weekend shopping",
  "amount": 500.00,
  "category": "Shopping"
}
```

Response:
```json
{
  "insight": "Weekend shopping represents about 4% of this month's spending. Consider setting a limit for shopping to keep your budget on track.",
  "percentage": 4,
  "recommendation": "Try moving 20% of your income to savings as soon as you get paid.",
  "category": "Shopping"
}
```

#### Get Insights
```http
GET /api/ai/insights
Authorization: Bearer {access_token}
```

## Configuration

Update `src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/digital_wallet
spring.datasource.username=root
spring.datasource.password=your_password

# JWT
jwt.secret=YourSuperSecretKeyForJWTTokenGenerationMustBeVeryLongAndSecureForProductionUse
jwt.expiration=900000
jwt.refresh-expiration=604800000

# CORS
cors.allowed-origins=http://localhost:5173,http://localhost:3000
```

## Running the Application

1. Ensure MySQL is running and database `digital_wallet` exists
2. Update database credentials in `application.properties`
3. Run: `mvn spring-boot:run`
4. API will be available at `http://localhost:8080`

## Security

- JWT-based authentication
- Access tokens expire in 15 minutes
- Refresh tokens expire in 7 days
- All endpoints except `/api/auth/**` require authentication
- CORS enabled for frontend origins

## Validation

- Password: Minimum 8 characters, at least one uppercase, one lowercase, one number
- Email: Valid email format, unique
- Phone: 10-15 digits, optional but unique if provided
- Amount: Minimum ₹1 for transactions, ₹10 for adding money
- Budget limit: Minimum ₹100

## Error Handling

All errors return JSON with:
```json
{
  "status": 400,
  "message": "Error message",
  "timestamp": "2026-07-16T12:00:00"
}
```

Validation errors return:
```json
{
  "status": 400,
  "errors": {
    "fieldName": "Validation message"
  },
  "timestamp": "2026-07-16T12:00:00"
}
```
