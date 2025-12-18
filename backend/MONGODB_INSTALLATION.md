# 📦 MongoDB Installation Guide

MongoDB is required for the Music App backend. Choose one of the following options:

## Option 1: Install MongoDB Locally (Recommended for Development)

### Ubuntu/Debian Linux

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod

# Verify MongoDB is running
sudo systemctl status mongod
```

### Fedora/RHEL/CentOS

```bash
# Create MongoDB repo file
sudo tee /etc/yum.repos.d/mongodb-org-7.0.repo <<EOF
[mongodb-org-7.0]
name=MongoDB Repository
baseurl=https://repo.mongodb.org/yum/redhat/\$releasever/mongodb-org/7.0/x86_64/
gpgcheck=1
enabled=1
gpgkey=https://www.mongodb.org/static/pgp/server-7.0.asc
EOF

# Install MongoDB
sudo yum install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable on boot
sudo systemctl enable mongod
```

### macOS

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB service
brew services start mongodb-community@7.0

# Verify installation
mongosh --version
```

### Arch Linux

```bash
# Install MongoDB from AUR
yay -S mongodb-bin

# Start MongoDB service
sudo systemctl start mongodb

# Enable on boot
sudo systemctl enable mongodb
```

## Option 2: Use MongoDB Atlas (Cloud - FREE Tier Available)

MongoDB Atlas is a cloud-hosted MongoDB service with a generous free tier.

### Steps:

1. **Sign up for MongoDB Atlas**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Create a free account

2. **Create a Free Cluster**
   - Choose the FREE tier (M0)
   - Select a cloud provider and region closest to you
   - Click "Create Cluster"

3. **Create a Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password
   - Grant "Read and write to any database" role

4. **Configure Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - ⚠️ For production, add only specific IP addresses

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster.xxxxx.mongodb.net/`

6. **Update Your .env File**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/musicapp?retryWrites=true&w=majority
   ```
   Replace `username`, `password`, and cluster details with your actual values.

## Option 3: Use Docker (Quick Setup)

```bash
# Pull MongoDB Docker image
docker pull mongo:latest

# Run MongoDB container
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -v mongodb_data:/data/db \
  mongo:latest

# Verify it's running
docker ps | grep mongodb
```

Your `.env` file can use the default:
```env
MONGODB_URI=mongodb://localhost:27017/musicapp
```

## Verification

After installation, verify MongoDB is running:

### Local Installation
```bash
# Check service status
sudo systemctl status mongod

# Test connection
mongosh
```

### Docker
```bash
docker exec -it mongodb mongosh
```

### MongoDB Atlas
- Test connection using the connection string in your application
- Or use MongoDB Compass GUI: https://www.mongodb.com/products/compass

## Troubleshooting

### MongoDB won't start (Linux)
```bash
# Check logs
sudo tail -f /var/log/mongodb/mongod.log

# Check if port 27017 is in use
sudo lsof -i :27017

# Reset data directory permissions
sudo chown -R mongodb:mongodb /var/lib/mongodb
```

### Connection refused
```bash
# Make sure MongoDB is running
sudo systemctl start mongod

# Check firewall
sudo ufw allow 27017
```

### Can't connect to Atlas
- Verify your IP is whitelisted in Network Access
- Check username/password are correct
- Ensure connection string is properly formatted

## Next Steps

After MongoDB is installed and running:

1. Return to the backend directory:
   ```bash
   cd /home/usman/Desktop/musicapp/backend
   ```

2. Seed the database with initial data:
   ```bash
   npm run seed
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```

4. Verify the API is working:
   ```bash
   curl http://localhost:5000/api/health
   ```

---

**Happy Coding! 🎵**
