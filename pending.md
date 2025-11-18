=================================================================================

1.Create .env file
macOS/Linux:
touch .env

Add inside:

JWT_SECRET=yourSuperSecretKey
GCS_BUCKET=your-bucket-name

=================================================================================

2. Put your serviceAccountKey.json

Place your Firebase Admin SDK private key inside:

WebView-Backend/serviceAccountKey.json


⚠️ Never commit this file to GitHub
Add .gitignore:

serviceAccountKey.json
.env
node_modules/

=================================================================================

3.Testing 

Run "npm run dev"

=================================================================================

4. — Firestore Project Schema

Inside Firestore, create a collection called:

projects


Each project document will look like this:

{
  "projectId": "auto-generated-doc-id",
  "userId": "uid-of-public-user",
  "projectName": "My App",
  "url": "https://example.com",
  "bundleId": "com.example.app",
  "appName": "Example App",

  "permissions": [],
  "colors": {},

  "iconPath": null,
  "splashPath": null,
  "keystorePath": null,

  "apkPath": null,
  "aabPath": null,

  "status": "DRAFT",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}

Project Status Values
DRAFT
READY_FOR_BUILD
BUILDING
FAILED
DONE

=================================================================================