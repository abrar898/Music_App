# Firebase Setup Guide

## Step 1: Enable Firebase Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **auth-app-f5e5a**
3. Navigate to **Authentication** in the left sidebar
4. Click **Get Started** if you haven't enabled it yet
5. Go to the **Sign-in method** tab
6. Click on **Email/Password**
7. **Enable** the Email/Password provider
8. Click **Save**

## Step 2: Configure Firebase Storage

1. In Firebase Console, go to **Storage** in the left sidebar
2. Click **Get Started**
3. Choose **Start in test mode** (for development) or set up custom rules
4. Select a location for your storage bucket
5. Click **Done**

### Storage Rules (for development)

For testing, you can use these rules in Storage > Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /music/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 3: Verify Configuration

Your Firebase config is already set in `config/firebase-config.js`:
- Project ID: `auth-app-f5e5a`
- Auth Domain: `auth-app-f5e5a.firebaseapp.com`

## Step 4: Test Authentication

1. Run the app: `npm start`
2. Try to register a new account
3. Try to login with the registered account

## Troubleshooting

### "Firebase: Error (auth/operation-not-allowed)"
- **Solution**: Enable Email/Password authentication in Firebase Console (Step 1)

### "Firebase: Error (auth/invalid-email)"
- **Solution**: Check that you're entering a valid email format

### "Firebase: Error (auth/weak-password)"
- **Solution**: Password must be at least 6 characters

### "Firebase: Error (auth/user-not-found)" or "auth/wrong-password"
- **Solution**: Make sure you've registered the account first

### Storage Upload Errors
- **Solution**: Make sure Storage is enabled and rules allow authenticated users to write

## Common Errors

1. **Module not found errors**: Run `npm install` again
2. **Firebase connection errors**: Check your internet connection and Firebase project status
3. **Authentication not working**: Verify Email/Password is enabled in Firebase Console

