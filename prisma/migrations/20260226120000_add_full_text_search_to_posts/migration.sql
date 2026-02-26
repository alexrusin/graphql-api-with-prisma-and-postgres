-- AlterTable
ALTER TABLE "Post"
ADD COLUMN search_vector tsvector
GENERATED ALWAYS AS (
  setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
  setweight(to_tsvector('english', coalesce(content, '')), 'B')
) STORED;

-- CreateIndex
CREATE INDEX post_search_vector_idx
ON "Post"
USING GIN (search_vector);
