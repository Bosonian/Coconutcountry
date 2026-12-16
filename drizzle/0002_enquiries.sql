ALTER TABLE guide_requests ADD COLUMN source TEXT NOT NULL DEFAULT 'guide';
--> statement-breakpoint
CREATE INDEX guide_recent ON guide_requests(created_at DESC,id);
