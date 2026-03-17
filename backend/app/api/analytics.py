from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timezone
from app.database import get_db
from app.models import DriftScore, User, TestAttempt
from app.schemas import DriftScoreOut
from app.core.security import require_role
from app.services.ml_engine import drift_engine

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/drift-scores", response_model=List[DriftScoreOut])
def get_drift_scores(student_id: int = None, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher", "student"))):
    query = db.query(DriftScore)
    if current_user["role"] == "student":
        # Students can only see their own scores
        query = query.filter(DriftScore.student_id == current_user["user_id"])
    elif student_id:
        query = query.filter(DriftScore.student_id == student_id)
        
    return query.order_by(DriftScore.calculated_at.desc()).all()

@router.post("/calculate-score/{student_id}", response_model=DriftScoreOut)
def calculate_drift_score(student_id: int, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher"))):
    """
    Manually triggers drift score calculation for a student based on their recent activity.
    In a real app, this would be a background job.
    """
    student = db.query(User).filter(User.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
        
    # Gather mock features based on recent attempts
    recent_attempts = db.query(TestAttempt).filter(TestAttempt.student_id == student_id).order_by(TestAttempt.completed_at.desc()).limit(5).all()
    
    if not recent_attempts:
        raise HTTPException(status_code=400, detail="Not enough data to calculate drift score")
        
    # Mocking feature extraction from attempts
    scores = [a.score for a in recent_attempts if a.score is not None]
    avg_score = sum(scores) / len(scores) if scores else 0
    accuracy_trend = (scores[0] - scores[-1]) if len(scores) > 1 else 0  # Latest minus oldest
    
    avg_time = sum([a.total_time_seconds for a in recent_attempts if a.total_time_seconds]) / len(recent_attempts) if recent_attempts else 0
    
    features = {
        'accuracy_trend': accuracy_trend,  # Negative means score went down
        'response_time': avg_time / max(len(recent_attempts), 1),
        'retry_rate': 2.5,  # Mocked from clickstream
        'topic_switching': 1.2,
        'hint_usage': 3,
        'session_duration': avg_time * 2
    }
    
    score = drift_engine.predict_score(features)
    
    drift_record = DriftScore(
        student_id=student_id,
        score=score,
        accuracy_trend=features['accuracy_trend'],
        response_time=features['response_time'],
        retry_rate=features['retry_rate'],
        topic_switching=features['topic_switching'],
        hint_usage=features['hint_usage'],
        session_duration=features['session_duration'],
        topic="Overall",
        calculated_at=datetime.now(timezone.utc)
    )
    db.add(drift_record)
    db.commit()
    db.refresh(drift_record)
    return drift_record
