-- Make national_id optional in sellers and agents tables
-- (ID verification is handled separately; registration no longer requires it)

ALTER TABLE sellers ALTER COLUMN national_id DROP NOT NULL;
ALTER TABLE agents  ALTER COLUMN national_id DROP NOT NULL;
