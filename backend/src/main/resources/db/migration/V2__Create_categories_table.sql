-- Migration: Create categories table
-- Description: Creates the categories table for organizing transactions

DO $$ BEGIN
    CREATE TYPE category_type_enum AS ENUM ('INCOME', 'EXPENSE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    category_type category_type_enum NOT NULL,
    color VARCHAR(7),
    icon VARCHAR(100),
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    
    CONSTRAINT fk_categories_user_id 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_categories_user_id ON categories(user_id);
CREATE INDEX idx_categories_category_type ON categories(category_type);
CREATE INDEX idx_categories_active ON categories(active);
CREATE INDEX idx_categories_name ON categories(name);

-- Create trigger for updating updated_at timestamp
CREATE TRIGGER update_categories_updated_at 
    BEFORE UPDATE ON categories 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments for documentation
COMMENT ON TABLE categories IS 'Table storing transaction categories for organizing income and expenses';
COMMENT ON COLUMN categories.id IS 'Primary key - unique category identifier';
COMMENT ON COLUMN categories.name IS 'Name of the category';
COMMENT ON COLUMN categories.description IS 'Optional description of the category';
COMMENT ON COLUMN categories.category_type IS 'Type of category - INCOME or EXPENSE';
COMMENT ON COLUMN categories.color IS 'Hex color code for UI display (e.g., #FF5733)';
COMMENT ON COLUMN categories.icon IS 'Icon name or identifier for UI display';
COMMENT ON COLUMN categories.active IS 'Flag indicating if category is active';
COMMENT ON COLUMN categories.user_id IS 'Foreign key reference to users table';
