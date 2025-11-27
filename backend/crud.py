from sqlalchemy.orm import Session
import models, schemas
from crypto import encrypt, decrypt

def get_transactions(db: Session, skip: int = 0, limit: int = 100):
    transactions = db.query(models.Transaction).offset(skip).limit(limit).all()
    # Decrypt data
    results = []
    for t in transactions:
        try:
            decrypted_amount = float(decrypt(t.amount))
        except:
            decrypted_amount = 0.0
        
        results.append(schemas.TransactionResponse(
            id=t.id,
            type=t.type,
            amount=decrypted_amount,
            description=decrypt(t.description),
            category=decrypt(t.category),
            date=t.date
        ))
    return results

def create_transaction(db: Session, transaction: schemas.TransactionCreate):
    # Encrypt data
    encrypted_amount = encrypt(str(transaction.amount))
    encrypted_description = encrypt(transaction.description)
    encrypted_category = encrypt(transaction.category)

    db_transaction = models.Transaction(
        type=transaction.type,
        amount=encrypted_amount,
        description=encrypted_description,
        category=encrypted_category,
        date=transaction.date
    )
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    
    # Return decrypted response
    return schemas.TransactionResponse(
        id=db_transaction.id,
        type=db_transaction.type,
        amount=transaction.amount,
        description=transaction.description,
        category=transaction.category,
        date=db_transaction.date
    )

def delete_transaction(db: Session, transaction_id: int):
    transaction = db.query(models.Transaction).filter(models.Transaction.id == transaction_id).first()
    if transaction:
        db.delete(transaction)
        db.commit()
        return True
    return False

def update_transaction(db: Session, transaction_id: int, transaction_data: schemas.TransactionCreate):
    db_transaction = db.query(models.Transaction).filter(models.Transaction.id == transaction_id).first()
    if not db_transaction:
        return None
    
    db_transaction.type = transaction_data.type
    db_transaction.amount = encrypt(str(transaction_data.amount))
    db_transaction.description = encrypt(transaction_data.description)
    db_transaction.category = encrypt(transaction_data.category)
    db_transaction.date = transaction_data.date
    
    db.commit()
    db.refresh(db_transaction)
    
    return schemas.TransactionResponse(
        id=db_transaction.id,
        type=db_transaction.type,
        amount=transaction_data.amount,
        description=transaction_data.description,
        category=transaction_data.category,
        date=db_transaction.date
    )
