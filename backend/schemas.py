from pydantic import BaseModel
from datetime import date
from typing import Optional

class TransactionBase(BaseModel):
    type: str
    amount: float # Input as float
    description: str
    category: str
    date: date

class TransactionCreate(TransactionBase):
    pass

class TransactionResponse(TransactionBase):
    id: int

    class Config:
        from_attributes = True
