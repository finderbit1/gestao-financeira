-- Migration: Create transactions table
-- Description: Creates the transactions table for recording financial transactions

DO $$ BEGIN
    CREATE TYPE transaction_type_enum AS ENUM ('INCOME', 'EXPENSE', 'TRANSFER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE transactions (
    id BIGSERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    transaction_date TIMESTAMP NOT NULL,
    transaction_type transaction_type_enum NOT NULL,
    notes VARCHAR(500),
    recurring BOOLEAN NOT NULL DEFAULT false,
    recurring_frequency VARCHAR(50),
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    account_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    
    CONSTRAINT fk_transactions_user_id 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE,
    
    CONSTRAINT fk_transactions_account_id 
        FOREIGN KEY (account_id) 
        REFERENCES accounts(id) 
        ON DELETE CASCADE,
    
    CONSTRAINT fk_transactions_category_id 
        FOREIGN KEY (category_id) 
        REFERENCES categories(id) 
        ON DELETE CASCADE,
    
    CONSTRAINT chk_transactions_amount_positive 
        CHECK (amount > 0)
);

-- Create indexes for better performance
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_account_id ON transactions(account_id);
CREATE INDEX idx_transactions_category_id ON transactions(category_id);
CREATE INDEX idx_transactions_transaction_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_transaction_type ON transactions(transaction_type);
CREATE INDEX idx_transactions_active ON transactions(active);
CREATE INDEX idx_transactions_recurring ON transactions(recurring);

-- Create composite indexes for common queries
CREATE INDEX idx_transactions_user_date ON transactions(user_id, transaction_date DESC);
CREATE INDEX idx_transactions_user_type_date ON transactions(user_id, transaction_type, transaction_date DESC);
CREATE INDEX idx_transactions_account_date ON transactions(account_id, transaction_date DESC);

-- Create trigger for updating updated_at timestamp
CREATE TRIGGER update_transactions_updated_at 
    BEFORE UPDATE ON transactions 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments for documentation
COMMENT ON TABLE transactions IS 'Table storing all financial transactions (income, expenses, transfers)';
COMMENT ON COLUMN transactions.id IS 'Primary key - unique transaction identifier';
COMMENT ON COLUMN transactions.description IS 'Description of the transaction';
COMMENT ON COLUMN transactions.amount IS 'Transaction amount (must be positive)';
COMMENT ON COLUMN transactions.transaction_date IS 'Date and time when the transaction occurred';
COMMENT ON COLUMN transactions.transaction_type IS 'Type of transaction - INCOME, EXPENSE, or TRANSFER';
COMMENT ON COLUMN transactions.notes IS 'Optional additional notes about the transaction';
COMMENT ON COLUMN transactions.recurring IS 'Flag indicating if this is a recurring transaction';
COMMENT ON COLUMN transactions.recurring_frequency IS 'Frequency of recurring transaction (e.g., monthly, weekly)';
COMMENT ON COLUMN transactions.active IS 'Flag indicating if transaction is active';
COMMENT ON COLUMN transactions.user_id IS 'Foreign key reference to users table';
COMMENT ON COLUMN transactions.account_id IS 'Foreign key reference to accounts table';
COMMENT ON COLUMN transactions.category_id IS 'Foreign key reference to categories table';
