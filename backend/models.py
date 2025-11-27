from sqlalchemy import Column, Integer, String, Date
from database import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    type = Column(String(50)) # 'income' or 'expense' - Not encrypted for filtering (or maybe encrypted? User said "simulasi proses CRUD... memanfaatkan kriptografi". Usually we encrypt sensitive data. Let's encrypt amount, description, category. Type might be needed for basic structure, but let's keep it plain for simplicity of querying, or encrypt it too? The prompt implies using crypto for the process. Let's encrypt amount, description, category. Type is structural.)
    amount = Column(String(255)) # Encrypted
    description = Column(String(255)) # Encrypted
    category = Column(String(255)) # Encrypted
    date = Column(Date)
