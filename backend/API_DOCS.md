# API Documentation

Base URL: `http://localhost:5000`

## Authentication

### POST /api/auth/signup
- Body: { name: string, email: string, password: string }
- Response 201: { message, user: { id, name, email }, token }

### POST /api/auth/login
- Body: { email: string, password: string }
- Response 200: { message, user: { id, name, email }, token }

### GET /api/auth/profile
- Headers: Authorization: Bearer {token}
- Response 200: { user: { id, name, email, created_at } }

### POST /api/auth/logout
- Response 200: { message: "Logout successful (client should clear token)" }

## Recommendations

### POST /api/recommend
- Body: { name?: string, zodiac: string, birth_date?: string, birth_time?: string, birth_place?: string }
- Response 201: { gemstone, planet, description, benefits, wearingMethod, aiExplanation, record }

### GET /api/recommend/history
- Headers: Authorization: Bearer {token} (optional, returns user's history if provided)
- Response 200: { data: [ { id, user_id, name, zodiac, recommended_gemstone, created_at } ] }
