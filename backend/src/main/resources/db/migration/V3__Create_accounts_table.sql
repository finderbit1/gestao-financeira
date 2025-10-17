-- Migration: Create accounts table
-- Description: Creates the accounts table for managing user financial accounts

DO $$ BEGIN
    CREATE TYPE account_type_enum AS ENUM ('CHECKING', 'SAVINGS', 'INVESTMENT', 'CREDIT_CARD', 'CASH', 'OTHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE accounts (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    account_type account_type_enum NOT NULL,
    balance DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    
    CONSTRAINT fk_accounts_user_id 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE,
    
    CONSTRAINT chk_accounts_balance_positive 
        CHECK (balance >= 0)
);

-- Create indexes for better performance
CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE INDEX idx_accounts_account_type ON accounts(account_type);
CREATE INDEX idx_accounts_active ON accounts(active);
CREATE INDEX idx_accounts_balance ON accounts(balance);

-- Create trigger for updating updated_at timestamp
CREATE TRIGGER update_accounts_updated_at 
    BEFORE UPDATE ON accounts 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments for documentation
COMMENT ON TABLE accounts IS 'Table storing user financial accounts (checking, savings, etc.)';
COMMENT ON COLUMN accounts.id IS 'Primary key - unique account identifier';
COMMENT ON COLUMN accounts.name IS 'Name of the account';
COMMENT ON COLUMN accounts.description IS 'Optional description of the account';
COMMENT ON COLUMN accounts.account_type IS 'Type of account - CHECKING, SAVINGS, INVESTMENT, etc.';
COMMENT ON COLUMN accounts.balance IS 'Current balance of the account (cannot be negative)';
COMMENT ON COLUMN accounts.active IS 'Flag indicating if account is active';
COMMENT ON COLUMN accounts.user_id IS 'Foreign key reference to users table';
