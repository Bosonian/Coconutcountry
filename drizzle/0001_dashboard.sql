CREATE TABLE dashboard_identity (slot INTEGER PRIMARY KEY CHECK(slot=1), account_id TEXT NOT NULL);
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN stage TEXT NOT NULL DEFAULT 'new';
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN priority TEXT NOT NULL DEFAULT 'normal';
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN due TEXT;
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN notes TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN amount INTEGER;
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN booked_at TEXT;
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN contacted_at TEXT;
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN withdrawn_at TEXT;
--> statement-breakpoint
ALTER TABLE guide_requests ADD COLUMN revision INTEGER NOT NULL DEFAULT 0;
