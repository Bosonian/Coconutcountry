CREATE TABLE guide_requests (
 id TEXT PRIMARY KEY, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 email TEXT NOT NULL, language TEXT NOT NULL, interest TEXT NOT NULL,
 trip_days INTEGER NOT NULL, travel_month TEXT, travellers INTEGER NOT NULL,
 pace TEXT NOT NULL, itinerary TEXT NOT NULL, guide_path TEXT NOT NULL,
 follow_up INTEGER NOT NULL DEFAULT 0, consent_version TEXT NOT NULL,
 delivery TEXT NOT NULL DEFAULT 'queued', delivery_id TEXT, updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE request_limits (key TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
