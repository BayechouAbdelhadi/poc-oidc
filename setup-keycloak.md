# Quick Keycloak Setup

## 🚀 Step-by-Step Setup (5 minutes)

### 1. Access Keycloak Admin Console
- **URL:** http://localhost:8080
- **Username:** `admin`
- **Password:** `admin123`

### 2. Create NASIA Realm
1. Click **"Master"** dropdown (top-left corner)
2. Click **"Create Realm"**
3. **Realm name:** `nasia`
4. Click **"Create"**

### 3. Create Frontend Client
1. In the NASIA realm, go to **"Clients"**
2. Click **"Create"**
3. Fill in:
   - **Client ID:** `nasia-frontend`
   - **Client Protocol:** `openid-connect`
   - **Root URL:** `http://localhost:5173`
4. Click **"Save"**
5. In the client settings:
   - **Valid Redirect URIs:** `http://localhost:5173/*`
   - **Web Origins:** `http://localhost:5173`
   - **Access Type:** `public`
   - **Standard Flow Enabled:** `ON`
   - **Direct Access Grants Enabled:** `OFF`
   - **Implicit Flow Enabled:** `OFF`
   - **Service Accounts Enabled:** `OFF`
6. Click **"Save"**

### 4. Create Backend Client
1. Go to **"Clients"** → **"Create"**
2. Fill in:
   - **Client ID:** `nasia-backend`
   - **Client Protocol:** `openid-connect`
   - **Root URL:** `http://localhost:3000`
3. Click **"Save"**
4. In the client settings:
   - **Access Type:** `confidential`
   - **Standard Flow Enabled:** `ON`
   - **Service Accounts Enabled:** `ON`
   - **Authorization Enabled:** `OFF`
5. Click **"Save"**
6. Go to **"Credentials"** tab
7. **Copy the Secret value** (you'll need this for backend)

### 5. Create Test User
1. Go to **"Users"**
2. Click **"Add user"**
3. Fill in:
   - **Username:** `testuser`
   - **Email:** `test@nasia.com`
   - **First Name:** `Test`
   - **Last Name:** `User`
   - **Email Verified:** `ON`
4. Click **"Save"**
5. Go to **"Credentials"** tab
6. Click **"Set password"**
7. **Password:** `test123`
8. **Temporary:** `OFF`
9. Click **"Save"**

### 6. Update Backend Configuration
1. Open `backend/.env`
2. Replace `your-client-secret` with the actual secret from step 4.7

### 7. Test the Application
1. **Frontend:** http://localhost:5173
2. **Backend:** http://localhost:3000
3. **Keycloak Admin:** http://localhost:8080

## ✅ Verification
- Frontend should show login button (no more infinite redirect)
- Clicking login should redirect to Keycloak login page
- After login, you should see user info and backend test button

## 🆘 If Still Having Issues
1. Check browser console for errors
2. Verify all URLs are correct
3. Make sure all services are running: `docker-compose ps`
4. Check Keycloak logs: `docker-compose logs keycloak`
