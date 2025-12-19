# Life Coach - AI-Powered Personal Development Platform

A full-stack application that integrates with OpenAI's custom GPTs to provide personalized life coaching, fitness advice, and nutrition guidance. The app maintains user profiles and conversation history to enable continuous, context-aware coaching sessions.

## Features

- **User Authentication**: Secure signup/login with JWT tokens
- **User Profiles**: Store personal metrics (age, weight, height, goals) for personalized advice
- **Multiple AI Coaches**: Integrate with various custom GPTs (Life Coach, Fitness Coach, Nutrition Coach)
- **Conversation Persistence**: All conversations are saved and can be continued later
- **Context Retention**: AI coaches have access to your profile and conversation history
- **Real-time Chat Interface**: Modern, responsive chat UI

## Tech Stack

### Backend
- Node.js with Express
- PostgreSQL database
- JWT authentication
- OpenAI API integration

### Frontend
- React with Vite
- React Router for navigation
- Axios for API calls
- Modern CSS with gradient design

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- OpenAI API key
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Life-Coach-Demo
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd client
npm install
cd ..
```

### 4. Set up PostgreSQL database

Create a new PostgreSQL database:

```bash
psql -U postgres
CREATE DATABASE lifecoach;
\q
```

Initialize the database schema:

```bash
psql -U postgres -d lifecoach -f database/schema.sql
```

### 5. Configure environment variables

Copy the example environment file and update it with your credentials:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/lifecoach
JWT_SECRET=your_secure_random_string_here
OPENAI_API_KEY=sk-your-openai-api-key

# Your Custom GPT IDs (optional - update in database instead)
GPT_LIFE_COACH_ID=gpt-xxxxx
GPT_FITNESS_ID=gpt-xxxxx
GPT_NUTRITION_ID=gpt-xxxxx
```

### 6. Update GPT configurations (Optional)

If you have custom GPT IDs from OpenAI, update them in the database:

```sql
UPDATE gpts SET gpt_id = 'your-custom-gpt-id' WHERE name = 'Life Coach';
UPDATE gpts SET gpt_id = 'your-fitness-gpt-id' WHERE name = 'Fitness Coach';
UPDATE gpts SET gpt_id = 'your-nutrition-gpt-id' WHERE name = 'Nutrition Coach';
```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run them separately:

**Backend:**
```bash
npm run server
```

**Frontend:**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Mode

Build the frontend:

```bash
cd client
npm run build
cd ..
```

Start the server:

```bash
npm start
```

## Usage Guide

### 1. Create an Account

- Navigate to http://localhost:3000
- Click "Register here" to create a new account
- Enter your email and password

### 2. Set Up Your Profile

- After registration, you'll be redirected to the Profile page
- Enter your personal metrics:
  - Age
  - Gender
  - Weight
  - Height
  - Goals (be specific about what you want to achieve)
- Click "Save Profile"

### 3. Start a Conversation

- Go to the Dashboard
- Choose one of the AI coaches
- Click "Start Conversation"
- Begin chatting with your AI coach

### 4. Continue Previous Conversations

- From the Dashboard, view your "Recent Conversations"
- Click "Continue" on any conversation to resume where you left off
- The AI will remember your previous discussions and profile information

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### GPTs
- `GET /api/gpts` - Get all available GPTs

### Conversations
- `GET /api/conversations` - Get all user conversations
- `GET /api/conversations/:id` - Get specific conversation with messages
- `POST /api/conversations` - Create new conversation
- `DELETE /api/conversations/:id` - Delete conversation

### Chat
- `POST /api/chat` - Send message and get AI response

## Database Schema

### Users
- `id`, `email`, `password_hash`, `created_at`, `updated_at`

### Profiles
- `id`, `user_id`, `age`, `weight`, `height`, `gender`, `goals`, `preferences`, `created_at`, `updated_at`

### GPTs
- `id`, `name`, `gpt_id`, `description`, `category`, `created_at`

### Conversations
- `id`, `user_id`, `gpt_id`, `title`, `created_at`, `updated_at`

### Messages
- `id`, `conversation_id`, `role`, `content`, `timestamp`

## How It Works

1. **User Registration/Login**: Users create accounts and receive JWT tokens for authentication

2. **Profile Creation**: Users enter their personal information which is stored in the database

3. **Starting Conversations**: When a user starts a conversation with a GPT, a new conversation record is created

4. **Sending Messages**:
   - User sends a message
   - Message is saved to the database
   - System retrieves user profile and conversation history
   - Profile context is injected into the system prompt
   - OpenAI API is called with the full conversation history
   - AI response is saved and returned to the user

5. **Context Retention**: Each subsequent message includes:
   - User profile information
   - All previous messages in the conversation
   - This ensures the AI maintains context and provides personalized advice

## Customization

### Adding New GPTs

To add a new custom GPT:

1. Create your custom GPT in OpenAI's platform
2. Get the GPT ID
3. Add it to the database:

```sql
INSERT INTO gpts (name, gpt_id, description, category)
VALUES ('Your GPT Name', 'gpt-your-id', 'Description', 'category');
```

### Modifying Profile Fields

To add new profile fields:

1. Update the database schema in `database/schema.sql`
2. Update the profile routes in `server/routes/profile.js`
3. Update the Profile component in `client/src/pages/Profile.jsx`
4. Update the context builder in `server/routes/chat.js`

## Troubleshooting

### Database Connection Issues

If you get database connection errors:
- Verify PostgreSQL is running: `sudo service postgresql status`
- Check your DATABASE_URL in `.env`
- Ensure the database exists: `psql -U postgres -l`

### OpenAI API Errors

If you get OpenAI API errors:
- Verify your API key is correct
- Check you have sufficient credits in your OpenAI account
- Ensure you're using GPT-4 (or change the model in `server/routes/chat.js`)

### Frontend Not Loading

If the frontend doesn't load:
- Check the console for errors
- Verify both backend and frontend are running
- Clear browser cache and reload

## Future Enhancements

- Add image/file upload for progress tracking
- Implement data visualization for metrics over time
- Add voice input/output
- Support for group coaching sessions
- Integration with wearable devices
- Export conversation transcripts
- Schedule reminders and check-ins

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
