// This file is the entry point for Hostinger's default Node.js deployment configuration.
// Hostinger defaults the "Startup File" to server.js in the root.
// Since this is a TypeScript project, the actual compiled code is in dist/server.js.
// This simply loads the compiled server.

require('./dist/server.js');
