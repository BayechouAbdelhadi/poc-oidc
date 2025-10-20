# Troubleshooting Guide

## Common Issues and Solutions

### 🔍 Backend Issues

#### Backend Not Starting
**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Kill process using port 3000
npx kill-port 3000

# Or find and kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### Database Connection Issues
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution**:
```bash
# Make sure PostgreSQL is running
docker-compose up -d postgres

# Check if PostgreSQL is accessible
docker-compose logs postgres
```

#### JWT Token Issues
**Error**: `JsonWebTokenError: invalid token`

**Solution**:
- Check if JWT_SECRET is set in backend/.env
- Ensure tokens are being sent in Authorization header
- Verify token hasn't expired

### 🔍 Frontend Issues

#### Frontend Not Starting
**Error**: `Port 5173 is in use, trying another one...`

**Solution**:
```bash
# Kill process using port 5173
npx kill-port 5173

# Or use the alternative port (5174)
# The app will automatically use the next available port
```

#### CORS Errors
**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution**:
- Check if backend is running on correct port
- Verify VITE_BACKEND_URL in frontend/.env.local
- Ensure backend CORS is configured for frontend URL

#### Login/Registration Failures
**Error**: `Request failed with status code 401/409`

**Solution**:
- Check if backend is running
- Verify user credentials (testuser/test123)
- Check backend logs for detailed error messages

### 🔍 OIDC Issues

#### Discovery Endpoint Not Working
**Error**: `GET http://localhost:3000/oidc/.well-known/openid_configuration 404`

**Solution**:
- Ensure backend is running
- Check if OidcModule is properly imported in app.module.ts
- Verify the route is correctly mapped

#### Token Validation Issues
**Error**: `Invalid token` or `User not found`

**Solution**:
- Check if JWT_SECRET matches between token generation and validation
- Verify user exists in the in-memory store
- Check token expiration time

### 🔍 Infrastructure Issues

#### Docker Issues
**Error**: `docker-compose: command not found`

**Solution**:
```bash
# Install Docker Desktop
# Or use docker compose (without hyphen) if using newer Docker versions
docker compose up -d
```

#### PostgreSQL Issues
**Error**: `FATAL: password authentication failed for user "nasia"`

**Solution**:
- Check database credentials in docker-compose.yml
- Verify environment variables in backend/.env
- Restart PostgreSQL container: `docker-compose restart postgres`

### 🧪 Testing Steps

#### 1. Check All Services
```bash
# Check if all services are running
docker-compose ps

# Check backend
curl http://localhost:3000

# Check OIDC discovery
curl http://localhost:3000/oidc/.well-known/openid_configuration
```

#### 2. Test Authentication
```bash
# Test login
curl -X POST http://localhost:3000/oidc/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test123"}'

# Test registration
curl -X POST http://localhost:3000/oidc/register \
  -H "Content-Type: application/json" \
  -d '{"username":"newuser","email":"new@example.com","firstName":"New","lastName":"User","password":"password123"}'
```

#### 3. Test Frontend
1. Open http://localhost:5174
2. Try login with testuser/test123
3. Try registration with new user
4. Test backend connection button

### 🔧 Debug Mode

#### Enable Backend Debug Logging
```typescript
// In backend/src/main.ts
app.useLogger(['log', 'error', 'warn', 'debug', 'verbose']);
```

#### Enable Frontend Debug Logging
```typescript
// In frontend/src/App.tsx, add console.log statements
console.log('Login attempt:', formData);
console.log('Response:', response);
```

### 📞 Still Having Issues?

1. **Check Logs**:
   ```bash
   # Backend logs
   cd backend && npm run start:dev
   
   # Docker logs
   docker-compose logs
   ```

2. **Verify Environment**:
   - Check all .env files exist and have correct values
   - Verify ports are not in use
   - Ensure Node.js version is 18+

3. **Reset Everything**:
   ```bash
   # Stop all services
   docker-compose down
   
   # Remove volumes (WARNING: This will delete all data)
   docker-compose down -v
   
   # Start fresh
   docker-compose up -d
   cd backend && npm run start:dev
   cd frontend && npm run dev
   ```

4. **Check Network**:
   - Ensure no firewall is blocking ports 3000, 5174, 5432
   - Check if antivirus is interfering
   - Verify localhost resolution

### 🎯 Quick Fixes

- **Port conflicts**: Use `npx kill-port <port>` to free ports
- **Module not found**: Run `npm install` in both backend and frontend
- **Permission denied**: Run terminal as administrator (Windows) or use `sudo` (Linux/Mac)
- **Cache issues**: Clear browser cache or use incognito mode