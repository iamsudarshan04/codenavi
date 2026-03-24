from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class Repository(Base):
    __tablename__ = "repositories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    owner = Column(String)
    url = Column(String, unique=True)
    description = Column(Text)
    language = Column(String)
    stars = Column(Integer)
    forks = Column(Integer)
    created_at = Column(DateTime)
    updated_at = Column(DateTime)
