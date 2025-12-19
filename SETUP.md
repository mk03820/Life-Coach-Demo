# Quick Setup Guide

This guide will help you get the Life Coach app running quickly.

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Set Up PostgreSQL

**Install PostgreSQL** (if not already installed):

```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# macOS with Homebrew
brew install postgresql
brew services start postgresql

# Windows
# Download installer from https://www.postgresql.org/download/windows/
```

**Create Database:**

```bash
# Connect to PostgreSQL
psql -U postgres

# In psql prompt:
CREATE DATABASE lifecoach;
\q
```

**Initialize Schema:**

```bash
psql -U postgres -d lifecoach -f database/schema.sql
```

### 3. Configure Environment

```bash
# Copy the example env file
cp .env.example .env

# Edit .env with your favorite editor
nano .env  # or code .env, vim .env, etc.
```

**Required Configuration:**

```
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/lifecoach
JWT_SECRET=generate_a_random_string_here
OPENAI_API_KEY=sk-your-openai-api-key-here
```

**To generate a secure JWT_SECRET:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Get Your OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign in or create an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy it to your `.env` file

### 5. Run the Application

```bash
# Run both frontend and backend
npm run dev
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### 6. Create Your First Account

1. Open http://localhost:3000
2. Click "Register here"
3. Enter email and password
4. Set up your profile with your personal information
5. Start chatting with your AI coaches!

## Verification Checklist

- [ ] PostgreSQL is installed and running
- [ ] Database `lifecoach` is created
- [ ] Schema is initialized (tables created)
- [ ] `.env` file is configured with all required variables
- [ ] Backend dependencies are installed (`npm install`)
- [ ] Frontend dependencies are installed (`cd client && npm install`)
- [ ] OpenAI API key is valid and has credits
- [ ] Both servers are running (`npm run dev`)
- [ ] Frontend loads at http://localhost:3000
- [ ] You can register a new account
- [ ] You can log in
- [ ] You can update your profile
- [ ] You can start a conversation

## Common Issues

### "Cannot connect to database"

```bash
# Check if PostgreSQL is running
sudo service postgresql status

# Start it if needed
sudo service postgresql start
```

### "OPENAI_API_KEY is not set"

Make sure your `.env` file has the correct API key:
```
OPENAI_API_KEY=sk-proj-...
```

### "Port 5000 already in use"

Change the port in `.env`:
```
PORT=5001
```

### Frontend shows blank page

1. Check browser console for errors (F12)
2. Make sure backend is running
3. Clear browser cache
4. Try a different browser

## Need Help?

If you encounter issues:

1. Check the main README.md for detailed documentation
2. Look at the console output for error messages
3. Verify all environment variables are set correctly
4. Make sure all dependencies are installed
5. Check that PostgreSQL is running and accessible

## Next Steps

After setup:

1. Set up your profile with accurate information
2. Explore the different AI coaches
3. Start conversations and see how the AI uses your profile
4. Try continuing conversations to see context retention
5. Customize the GPTs in the database for your use case

Happy coaching!
