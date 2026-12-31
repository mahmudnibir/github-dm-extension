/**
 * Legacy OAuth helper retired.
 *
 * The previous version exchanged GitHub authorization codes directly from
 * extension code and embedded an OAuth client secret. A client secret must
 * never ship with a browser extension.
 *
 * The Manifest V3 extension loads background.js as its service worker.
 * OAuth code exchange belongs on the trusted backend in app.js, which reads
 * GITHUB_CLIENT_SECRET from the server environment.
 *
 * Do not add OAuth client secrets or access tokens to this file.
 */
