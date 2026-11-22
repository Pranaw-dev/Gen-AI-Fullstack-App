[33mcommit cfa21f3ccb0fe338d13baa3099cc7559339ec865[m[33m ([m[1;36mHEAD[m[33m -> [m[1;32mmain[m[33m, [m[1;31morigin/main[m[33m)[m
Author: Pranaw-dev <juyal.pranaw@gmail.com>
Date:   Sun Nov 22 22:32:17 2026 +0530

    docs: add MongoDB troubleshooting documentation

[1mdiff --git a/docs/troubleshooting/mongodb-atlas-dns-troubleshooting-report.md b/docs/troubleshooting/mongodb-atlas-dns-troubleshooting-report.md[m
[1mnew file mode 100644[m
[1mindex 0000000..63f8790[m
[1m--- /dev/null[m
[1m+++ b/docs/troubleshooting/mongodb-atlas-dns-troubleshooting-report.md[m
[36m@@ -0,0 +1,200 @@[m
[32m+[m[32m# MongoDB Atlas Connection Troubleshooting Report[m
[32m+[m
[32m+[m[32m**Project:** Gen AI + Full Stack Web Development Project[m[41m  [m
[32m+[m[32m**Component:** Node.js, Express, Mongoose, MongoDB Atlas[m[41m  [m
[32m+[m[32m**Status:** Resolved in local development with a DNS-resolver workaround[m[41m  [m
[32m+[m[32m**Date:** 22 November 2026[m
[32m+[m
[32m+[m[32m## 1. Summary[m
[32m+[m
[32m+[m[32mThe Express backend could not connect to MongoDB Atlas. Mongoose repeatedly reported:[m
[32m+[m
[32m+[m[32m```text[m
[32m+[m[32mError: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThe Atlas cluster hostname was valid and its DNS SRV records could be retrieved from Windows Command Prompt. However, Node.js's default DNS SRV lookup failed. When Node.js was explicitly configured to query Google's public DNS resolver (`8.8.8.8`), the SRV lookup succeeded.[m
[32m+[m
[32m+[m[32mThe same DNS setting was then added to the backend's database configuration. After that change, the application successfully connected to MongoDB Atlas and started Express on port `3000`.[m
[32m+[m
[32m+[m[32m## 2. Initial symptoms[m
[32m+[m
[32m+[m[32mThe backend was started with Nodemon:[m
[32m+[m
[32m+[m[32m```bash[m
[32m+[m[32mnpx nodemon server.js[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThe `.env` file was loaded, but Mongoose failed while resolving the Atlas SRV record:[m
[32m+[m
[32m+[m[32m```text[m
[32m+[m[32mDatabase connection failed: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThis error occurred during DNS SRV lookup. It was not an authentication error from MongoDB, so repeatedly changing the database password or adding a database name to the URI was not a useful fix for this particular failure.[m
[32m+[m
[32m+[m[32m## 3. Diagnostic tests and findings[m
[32m+[m
[32m+[m[32m### 3.1 Windows DNS lookup[m
[32m+[m
[32m+[m[32mThe following command was run in Windows CMD:[m
[32m+[m
[32m+[m[32m```bash[m
[32m+[m[32mnslookup -type=SRV _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mIt succeeded and returned three Atlas shard hostnames, each using port `27017`:[m
[32m+[m
[32m+[m[32m```text[m
[32m+[m[32mac-hmmtwiv-shard-00-00.1ado7t1.mongodb.net[m
[32m+[m[32mac-hmmtwiv-shard-00-01.1ado7t1.mongodb.net[m
[32m+[m[32mac-hmmtwiv-shard-00-02.1ado7t1.mongodb.net[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThe default DNS server shown by Windows was `192.168.1.1`.[m
[32m+[m
[32m+[m[32m### 3.2 Public DNS lookup tests[m
[32m+[m
[32m+[m[32mThe same SRV lookup was also tested against Google DNS (`8.8.8.8`) and Cloudflare DNS (`1.1.1.1`). Both returned the same three Atlas shard records.[m
[32m+[m
[32m+[m[32m### 3.3 Node.js default DNS lookup[m
[32m+[m
[32m+[m[32mThe equivalent Node.js test was run:[m
[32m+[m
[32m+[m[32m```bash[m
[32m+[m[32mnode -e "require('node:dns').promises.resolveSrv('_mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net').then(records => console.log(records)).catch(err => console.error(err))"[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mIt failed with:[m
[32m+[m
[32m+[m[32m```text[m
[32m+[m[32mError: querySrv ECONNREFUSED _mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32m### 3.4 Node.js lookup using Google DNS[m
[32m+[m
[32m+[m[32mThe test was repeated after explicitly setting Google's DNS server:[m
[32m+[m
[32m+[m[32m```bash[m
[32m+[m[32mnode -e "const dns=require('node:dns'); dns.setServers(['8.8.8.8']); dns.promises.resolveSrv('_mongodb._tcp.interview-ai-cluster.1ado7t1.mongodb.net').then(records=>console.log(records)).catch(err=>console.error(err))"[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThis succeeded and returned the three Atlas shard records on port `27017`.[m
[32m+[m
[32m+[m[32m### Diagnostic conclusion[m
[32m+[m
[32m+[m[32mThe tests isolated the failure to the DNS lookup path used by Node.js with its default resolver configuration. Windows `nslookup` could retrieve the SRV records, while Node.js's default SRV lookup could not. Explicitly configuring Node.js to use Google DNS made the same Node.js lookup succeed.[m
[32m+[m
[32m+[m[32mThe exact underlying reason the default Node.js DNS path was refused was not conclusively identified. The evidence is consistent with a difference or incompatibility between the DNS resolution path used by Node.js and the resolver/network behavior on this computer. It does **not** prove that the router, ISP, Windows, or Node.js itself was solely at fault.[m
[32m+[m
[32m+[m[32m## 4. Changes made[m
[32m+[m
[32m+[m[32m### 4.1 Added an explicit DNS resolver in `src/config/database.js`[m
[32m+[m
[32m+[m[32mThe following lines were added before the Mongoose connection attempt:[m
[32m+[m
[32m+[m[32m```javascript[m
[32m+[m[32mconst dns = require('node:dns');[m
[32m+[m[32mdns.setServers(['8.8.8.8']);[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThis instructs Node.js's DNS resolver to use Google's public DNS server for DNS lookups that use this resolver.[m
[32m+[m
[32m+[m[32mThe resulting database module was:[m
[32m+[m
[32m+[m[32m```javascript[m
[32m+[m[32mconst dns = require('node:dns');[m
[32m+[m[32mdns.setServers(['8.8.8.8']);[m
[32m+[m
[32m+[m[32mconst mongoose = require('mongoose');[m
[32m+[m
[32m+[m[32masync function connectToDB() {[m
[32m+[m[32m    try {[m
[32m+[m[32m        await mongoose.connect(process.env.MONGO_URI);[m
[32m+[m[32m        console.log('Connected to MongoDB Atlas');[m
[32m+[m[32m    } catch (err) {[m
[32m+[m[32m        console.error('Database connection failed:', err.message);[m
[32m+[m[32m        throw err;[m
[32m+[m[32m    }[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32mmodule.exports = connectToDB;[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mNo separate DNS package was installed; `node:dns` is built into Node.js.[m
[32m+[m
[32m+[m[32m### 4.2 Corrected backend startup order in `server.js`[m
[32m+[m
[32m+[m[32mThe backend was changed to wait for the MongoDB connection before starting the Express HTTP server:[m
[32m+[m
[32m+[m[32m```javascript[m
[32m+[m[32mrequire('dotenv').config();[m
[32m+[m
[32m+[m[32mconst app = require('./src/app');[m
[32m+[m[32mconst connectToDB = require('./src/config/database');[m
[32m+[m
[32m+[m[32mconst PORT = process.env.PORT || 3000;[m
[32m+[m
[32m+[m[32masync function startServer() {[m
[32m+[m[32m    try {[m
[32m+[m[32m        await connectToDB();[m
[32m+[m
[32m+[m[32m        app.listen(PORT, () => {[m
[32m+[m[32m            console.log(`Server is running on port ${PORT}`);[m
[32m+[m[32m        });[m
[32m+[m[32m    } catch (err) {[m
[32m+[m[32m        console.error('Failed to start server:', err.message);[m
[32m+[m[32m        process.exit(1);[m
[32m+[m[32m    }[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32mstartServer();[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThis also corrected an earlier startup-order problem. Previously, `connectToDB()` was called without `await`, so `app.listen()` could start before the database connection had completed. With the updated flow, Express starts only after Mongoose connects successfully. If the connection fails, the startup function handles the error and exits with a failure status.[m
[32m+[m
[32m+[m[32m## 5. Successful result[m
[32m+[m
[32m+[m[32mAfter these changes, Nodemon displayed:[m
[32m+[m
[32m+[m[32m```text[m
[32m+[m[32m[nodemon] restarting due to changes...[m
[32m+[m[32m[nodemon] starting `node server.js`[m
[32m+[m[32m◇ injected env (1) from .env[m
[32m+[m[32mConnected to MongoDB Atlas[m
[32m+[m[32mServer is running on port 3000[m
[32m+[m[32m```[m
[32m+[m
[32m+[m[32mThis confirms that, in the local development environment at the time of the test:[m
[32m+[m
[32m+[m[32m1. Environment variables were loaded from `.env`.[m
[32m+[m[32m2. Mongoose successfully connected to MongoDB Atlas.[m
[32m+[m[32m3. Express started listening on port `3000` after the database connection succeeded.[m
[32m+[m
[32m+[m[32m## 6. Why the YouTube instructor did not encounter the same issue[m
[32m+[m
[32m+[m[32mThe instructor was likely using a different computer, operating system, DNS resolver, router, ISP, or network configuration. DNS behavior can differ between development environments.[m
[32m+[m
[32m+[m[32mThe evidence does not establish exactly which environmental difference caused the instructor's setup to work without the override. It does establish that this computer's Node.js default SRV lookup failed while a lookup explicitly using Google DNS succeeded.[m
[32m+[m
[32m+[m[32mMongoDB Compass was not the cause of this issue. Compass is a graphical client for inspecting and working with MongoDB data; the Node.js application uses Mongoose to connect programmatically. Both can use Atlas connection strings, but Compass is not required for the backend connection.[m
[32m+[m
[32m+[m[32m## 7. Security notes[m
[32m+[m
[32m+[m[32m- The real MongoDB connection string and credentials belong in the local `.env` file or in the deployment platform's environment-variable settings.[m
[32m+[m[32m- `.env` must remain excluded by `.gitignore` and must not be committed to GitHub.[m
[32m+[m[32m- `.env.example` should contain placeholder values only and can be committed.[m
[32m+[m[32m- Never print the full MongoDB URI or database password in application logs, screenshots, or public repositories.[m
[32m+[m[32m- If real credentials are ever exposed, rotate them in Atlas; deleting the exposed text alone is not sufficient.[m
[32m+[m
[32m+[m[32m## 8. Notes for future deployment and maintenance[m
[32m+[m
[32m+[m[32mThe `dns.setServers(['8.8.8.8'])` line is a local-development workaround based on the observed test results. It changes the DNS servers used by Node.js's DNS resolver in that process; it does not repair the underlying default DNS configuration on the computer.[m
[32m+[m
[32m+[m[32mBefore deployment to Railway or another hosting provider, test the application in that environment. The provider may have a different DNS setup, and the explicit override may not be necessary or appropriate there. Consider removing the hardcoded DNS override after fixing or changing the local DNS configuration, then retest the SRV lookup and Mongoose connection. Do not assume this local workaround is required in production.[m
[32m+[m
[32m+[m[32mAlso verify the current `server.js` still awaits `connectToDB()` before calling `app.listen()`.[m
[32m+[m
[32m+[m[32m## 9. Final takeaway[m
[32m+[m
[32m+[m[32mThe connection failure was not fixed by changing the MongoDB password or appending a database name to the URI. The decisive diagnostic finding was that Node.js's default DNS SRV lookup failed, while Node.js using Google's DNS (`8.8.8.8`) successfully resolved the Atlas SRV records. Applying that DNS resolver setting in the database configuration allowed Mongoose to connect, and the backend then started successfully.[m
