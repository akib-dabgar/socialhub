# Changelog

## 2026-06-14

### Changed

* Migrated all backend utilities (`errorHandler`, `deviceParser`, `sendEmail`, `aiCache`, `aiClient`, `sendCookie`, `awsFunctions`) to TypeScript.
* Migrated all backend middlewares (`catchAsync`, `error`, `auth`, `socketAuth`) to TypeScript.
* Replaced all legacy JavaScript utility and middleware files with type-safe `.ts` equivalents.
* Updated `tsconfig.json` dependencies and installed TypeScript declarations for `multer` and `multer-s3`.

## 2026-06-10

### Added

* Secure Access/Refresh token rotation and database-backed session tracking in MongoDB.
* Secure Socket.IO handshake authentication using cookie-based token validation.
* AI Feature integrations utilizing Anthropic Claude SDK with fallback offline mock capabilities.
* TypeScript compiler configurations and migrated Mongoose models (`User`, `Session`, `Post`, `Chat`, `Message`) to TypeScript.

---

Format

## Date

### Added

### Changed

### Fixed

### Removed
