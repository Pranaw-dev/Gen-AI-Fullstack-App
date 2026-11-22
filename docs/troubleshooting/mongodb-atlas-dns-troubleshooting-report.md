# MongoDB Atlas Connection Troubleshooting Report

**Project:** Gen AI + Full Stack Web Development Project  
**Component:** Node.js, Express, Mongoose, MongoDB Atlas  
**Status:** Resolved in local development with a DNS-resolver workaround  
**Date:** 22 November 2026

## 1. Summary

The Express backend could not connect to MongoDB Atlas. Mongoose repeatedly reported:

```text
Error: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net
```

The Atlas cluster hostname was valid and its DNS SRV records could be retrieved from Windows Command Prompt. However, Node.js's default DNS SRV lookup failed. When Node.js was explicitly configured to query Google's public DNS resolver (`8.8.8.8`), the SRV lookup succeeded.

The same DNS setting was then added to the backend's database configuration. After that change, the application successfully connected to MongoDB Atlas and started Express on port `3000`.

## 2. Initial symptoms

The backend was started with Nodemon:

```bash
npx nodemon server.js
```

The `.env` file was loaded, but Mongoose failed while resolving the Atlas SRV record:

```text
Database connection failed: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net
```

This error occurred during DNS SRV lookup. It was not an authentication error from MongoDB, so repeatedly changing the database password or adding a database name to the URI was not a useful fix for this particular failure.

## 3. Diagnostic tests and findings

### 3.1 Windows DNS lookup

The following command was run in Windows CMD:

```bash
nslookup -type=SRV _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net
```

It succeeded and returned three Atlas shard hostnames, each using port `27017`:

```text
ac-hmmtwiv-shard-00-00.1ado7t1.mongodb.net
ac-hmmtwiv-shard-00-01.1ado7t1.mongodb.net
ac-hmmtwiv-shard-00-02.1ado7t1.mongodb.net
```

The default DNS server shown by Windows was `192.168.1.1`.

### 3.2 Public DNS lookup tests

The same SRV lookup was also tested against Google DNS (`8.8.8.8`) and Cloudflare DNS (`1.1.1.1`). Both returned the same three Atlas shard records.

### 3.3 Node.js default DNS lookup

The equivalent Node.js test was run:

```bash
node -e "require('node:dns').promises.resolveSrv('_mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net').then(records => console.log(records)).catch(err => console.error(err))"
```

It failed with:

```text
Error: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net
```

### 3.4 Node.js lookup using Google DNS

The test was repeated after explicitly setting Google's DNS server:

```bash
node -e "const dns=require('node:dns'); dns.setServers(['8.8.8.8']); dns.promises.resolveSrv('_mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net').then(records=>console.log(records)).catch(err=>console.error(err))"
```

This succeeded and returned the three Atlas shard records on port `27017`.

### Diagnostic conclusion

The tests isolated the failure to the DNS lookup path used by Node.js with its default resolver configuration. Windows `nslookup` could retrieve the SRV records, while Node.js's default SRV lookup could not. Explicitly configuring Node.js to use Google DNS made the same Node.js lookup succeed.

The exact underlying reason the default Node.js DNS path was refused was not conclusively identified. The evidence is consistent with a difference or incompatibility between the DNS resolution path used by Node.js and the resolver/network behavior on this computer. It does **not** prove that the router, ISP, Windows, or Node.js itself was solely at fault.

## 4. Changes made

### 4.1 Added an explicit DNS resolver in `src/config/database.js`

The following lines were added before the Mongoose connection attempt:

```javascript
const dns = require('node:dns');
dns.setServers(['8.8.8.8']);
```

This instructs Node.js's DNS resolver to use Google's public DNS server for DNS lookups that use this resolver.

The resulting database module was:

```javascript
const dns = require('node:dns');
dns.setServers(['8.8.8.8']);

const mongoose = require('mongoose');

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB Atlas');
    } catch (err) {
        console.error('Database connection failed:', err.message);
        throw err;
    }
}

module.exports = connectToDB;
```

No separate DNS package was installed; `node:dns` is built into Node.js.

### 4.2 Corrected backend startup order in `server.js`

The backend was changed to wait for the MongoDB connection before starting the Express HTTP server:

```javascript
require('dotenv').config();

const app = require('./src/app');
const connectToDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectToDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err.message);
        process.exit(1);
    }
}

startServer();
```

This also corrected an earlier startup-order problem. Previously, `connectToDB()` was called without `await`, so `app.listen()` could start before the database connection had completed. With the updated flow, Express starts only after Mongoose connects successfully. If the connection fails, the startup function handles the error and exits with a failure status.

## 5. Successful result

After these changes, Nodemon displayed:

```text
[nodemon] restarting due to changes...
[nodemon] starting `node server.js`
◇ injected env (1) from .env
Connected to MongoDB Atlas
Server is running on port 3000
```

This confirms that, in the local development environment at the time of the test:

1. Environment variables were loaded from `.env`.
2. Mongoose successfully connected to MongoDB Atlas.
3. Express started listening on port `3000` after the database connection succeeded.

## 6. Why the YouTube instructor did not encounter the same issue

The instructor was likely using a different computer, operating system, DNS resolver, router, ISP, or network configuration. DNS behavior can differ between development environments.

The evidence does not establish exactly which environmental difference caused the instructor's setup to work without the override. It does establish that this computer's Node.js default SRV lookup failed while a lookup explicitly using Google DNS succeeded.

MongoDB Compass was not the cause of this issue. Compass is a graphical client for inspecting and working with MongoDB data; the Node.js application uses Mongoose to connect programmatically. Both can use Atlas connection strings, but Compass is not required for the backend connection.

## 7. Security notes

- The real MongoDB connection string and credentials belong in the local `.env` file or in the deployment platform's environment-variable settings.
- `.env` must remain excluded by `.gitignore` and must not be committed to GitHub.
- `.env.example` should contain placeholder values only and can be committed.
- Never print the full MongoDB URI or database password in application logs, screenshots, or public repositories.
- If real credentials are ever exposed, rotate them in Atlas; deleting the exposed text alone is not sufficient.

## 8. Notes for future deployment and maintenance

The `dns.setServers(['8.8.8.8'])` line is a local-development workaround based on the observed test results. It changes the DNS servers used by Node.js's DNS resolver in that process; it does not repair the underlying default DNS configuration on the computer.

Before deployment to Railway or another hosting provider, test the application in that environment. The provider may have a different DNS setup, and the explicit override may not be necessary or appropriate there. Consider removing the hardcoded DNS override after fixing or changing the local DNS configuration, then retest the SRV lookup and Mongoose connection. Do not assume this local workaround is required in production.

Also verify the current `server.js` still awaits `connectToDB()` before calling `app.listen()`.

## 9. Final takeaway

The connection failure was not fixed by changing the MongoDB password or appending a database name to the URI. The decisive diagnostic finding was that Node.js's default DNS SRV lookup failed, while Node.js using Google's DNS (`8.8.8.8`) successfully resolved the Atlas SRV records. Applying that DNS resolver setting in the database configuration allowed Mongoose to connect, and the backend then started successfully.
