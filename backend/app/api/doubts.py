from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timezone
from app.database import get_db
from app.models import Doubt, User
from app.schemas import DoubtCreate, DoubtOut, DoubtAnswer
from app.core.security import require_role

router = APIRouter(prefix="/api/doubts", tags=["Doubts"])

@router.get("/", response_model=List[DoubtOut])
def list_doubts(db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher", "student"))):
    # Teacher/Admin see all, Students see all but can only create their own
    return db.query(Doubt).all()

@router.post("/", response_model=DoubtOut, status_code=201)
def create_doubt(data: DoubtCreate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("student"))):
    # Check if similar doubt exists (simplified to exact match of topic)
    if data.topic:
        existing = db.query(Doubt).filter(Doubt.topic == data.topic, Doubt.is_answered == False).first()
        if existing:
            existing.ask_count += 1
            db.commit()
            db.refresh(existing)
            return existing
            
    doubt = Doubt(
        student_id=current_user["user_id"],
        question=data.question,
        topic=data.topic
    )
    db.add(doubt)
    db.commit()
    db.refresh(doubt)
    return doubt

@router.put("/{doubt_id}/answer", response_model=DoubtOut)
def answer_doubt(doubt_id: int, data: DoubtAnswer, db: Session = Depends(get_db), current_user: dict = Depends(require_role("teacher", "admin"))):
    doubt = db.query(Doubt).filter(Doubt.id == doubt_id).first()
    if not doubt:
        raise HTTPException(status_code=404, detail="Doubt not found")
        
    doubt.answer = data.answer
    doubt.is_answered = True
    doubt.answered_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(doubt)
    return doubt
