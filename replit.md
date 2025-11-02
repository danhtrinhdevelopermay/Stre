# Live Streaming Platform

## Overview

A professional live streaming platform powered by Cloudinary that enables users to create, manage, and broadcast live streams. The application provides RTMP ingestion, HLS playback, and real-time stream management capabilities through Cloudinary's video streaming infrastructure.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 19 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- Single Page Application (SPA) architecture with Vite as the build tool

**State Management**
- TanStack Query (React Query) for server state management and caching
- Automatic background refetching for live stream status updates (5-second intervals)
- Custom toast notification system using React hooks for user feedback

**UI Components**
- Radix UI primitives for accessible, unstyled components (Dialog, Toast, Select, Label, Slot)
- TailwindCSS v4 for utility-first styling with custom design tokens
- Shadcn-inspired component architecture with class-variance-authority for variant management
- Custom CSS properties for theming (light/dark mode support)

**Video Playback**
- HLS.js for HTTP Live Streaming playback in browsers
- Low-latency mode enabled for reduced stream delay
- Native video element fallback for Safari and HLS-compatible browsers

**Key Pages**
- HomePage: Stream listing and creation interface
- WatchPage: Live stream player with HLS playback
- StreamDetailPage: Stream configuration and RTMP credentials display

### Backend Architecture

**Server Framework**
- Express.js v5 for HTTP server and API routing
- TypeScript with ESM modules throughout the codebase
- Development server using tsx for TypeScript execution without compilation

**API Design**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Structured error handling with appropriate HTTP status codes

**Development Setup**
- Vite middleware integration in development mode for hot module replacement
- Production mode serves pre-built static files from dist directory
- Request logging middleware for API endpoint monitoring

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structure (MemStorage class)
- Auto-incrementing IDs for stream records
- Interface-based storage abstraction (IStorage) for future database migration

**Schema Design**
- Drizzle ORM schema definitions for PostgreSQL migration readiness
- Zod validation schemas derived from Drizzle table definitions
- Key entities: Live streams with Cloudinary integration metadata

**Stream Data Model**
- id: Unique stream identifier
- name: User-defined stream name
- cloudinaryStreamId: Reference to Cloudinary stream resource
- rtmpUrl: RTMP ingest endpoint for broadcasting software
- streamKey: Secret key for RTMP authentication
- hlsUrl: HLS playback URL for viewers
- status: Stream state (active/inactive)
- createdAt: Timestamp for record creation

### Authentication & Authorization

**Current State**
- No authentication system implemented
- Open access to all streams and management functions

**Cloudinary API Authentication**
- Basic authentication using API key and secret
- Credentials stored in environment variables (CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)
- Base64-encoded authorization headers for Cloudinary REST API calls

## External Dependencies

### Cloudinary Video Streaming Service

**Integration Purpose**
- Primary video infrastructure for live streaming capabilities
- Handles RTMP ingestion and HLS transcoding automatically

**API Endpoints Used**
- POST `/v2/video/{cloud_name}/live_streams` - Create new live stream
- DELETE `/v2/video/{cloud_name}/live_streams/{stream_id}` - Remove stream
- GET `/v2/video/{cloud_name}/live_streams/{stream_id}` - Check stream status

**Configuration Requirements**
- VITE_CLOUDINARY_CLOUD_NAME: Account identifier for API requests
- CLOUDINARY_API_KEY: API authentication key
- CLOUDINARY_API_SECRET: API authentication secret

**Stream Creation Flow**
1. Client requests new stream via backend API
2. Backend creates stream resource in Cloudinary
3. Cloudinary returns RTMP ingest endpoint and stream key
4. Cloudinary generates HLS output URL for playback
5. Backend stores stream metadata in database

### Database

**Planned Integration**
- PostgreSQL as production database (schema defined, not yet connected)
- Drizzle ORM for type-safe database operations
- Migration path from in-memory storage to persistent database
- Connection library: postgres (node-postgres alternative)

### Third-Party Libraries

**Video Playback**
- HLS.js: Client-side HLS stream player with MSE support

**Form Management**
- react-hook-form: Performant form state management
- @hookform/resolvers: Zod schema validation integration

**UI Framework**
- Radix UI: Headless accessible components
- Lucide React: Icon library
- React Icons: Additional icon set

**Validation**
- Zod v4: Runtime type validation and schema definition
- drizzle-zod: Schema generation from database models