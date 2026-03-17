from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json
from datetime import datetime, timezone
from app.database import get_db
from app.models import Test, Question, TestAttempt, User, ClassRoom
from app.schemas import TestCreate, TestOut, AttemptCreate, AttemptOut
from app.core.security import require_role

router = APIRouter(prefix="/api/tests", tags=["Tests"])

@router.get("/", response_model=List[TestOut])
def list_tests(db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher", "student"))):
    if current_user["role"] == "student":
        # Students only see active tests for their class
        user = db.query(User).filter(User.id == current_user["user_id"]).first()
        if not user.class_name:
            return []
        cls = db.query(ClassRoom).filter(ClassRoom.name == user.class_name).first()
        if not cls:
            return []
        return db.query(Test).filter(Test.classroom_id == cls.id, Test.status == "active").all()
    elif current_user["role"] == "teacher":
        return db.query(Test).filter(Test.teacher_id == current_user["user_id"]).all()
    return db.query(Test).all()

@router.post("/", response_model=TestOut, status_code=201)
def create_test(data: TestCreate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("teacher", "admin"))):
    test = Test(
        title=data.title,
        description=data.description,
        classroom_id=data.classroom_id,
        teacher_id=current_user["user_id"],
        duration_minutes=data.duration_minutes,
        total_questions=len(data.questions),
        scheduled_date=data.scheduled_date,
        status="active"
    )
    db.add(test)
    db.flush()
    
    for i, q in enumerate(data.questions):
        question = Question(
            test_id=test.id,
            question_text=q.question_text,
            question_type=q.question_type,
            options=q.options,
            correct_answer=q.correct_answer,
            points=q.points,
            order_num=i
        )
        db.add(question)
        
    db.commit()
    db.refresh(test)
    return test

# Test Attempts
@router.post("/{test_id}/attempts", response_model=AttemptOut)
def submit_attempt(test_id: int, data: AttemptCreate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("student"))):
    test = db.query(Test).filter(Test.id == test_id).first()
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
        
    # Auto-grade MCQ questions
    answers = json.loads(data.answers)
    score = 0
    questions = db.query(Question).filter(Question.test_id == test_id).all()
    q_dict = {str(q.id): q for q in questions}
    
    mcq_count = 0
    for q_id_str, ans in answers.items():
        q = q_dict.get(q_id_str)
        if q and q.question_type == 'mcq':
            mcq_count += 1
            # Assuming ans is index and correct_answer is stored as string '0', '1', etc.
            if str(ans) == str(q.correct_answer):
                score += q.points
                
    final_score = (score / max(mcq_count, 1)) * 100 if mcq_count > 0 else 0
    
    attempt = TestAttempt(
        test_id=test_id,
        student_id=current_user["user_id"],
        answers=data.answers,
        score=final_score,
        total_time_seconds=data.total_time_seconds,
        completed_at=datetime.now(timezone.utc)
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return attempt
