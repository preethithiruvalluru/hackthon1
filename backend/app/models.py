from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey, Table, Enum as SAEnum
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import enum
from app.database import Base


class RoleEnum(str, enum.Enum):
    admin = "admin"
    teacher = "teacher"
    student = "student"


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(SAEnum(RoleEnum), nullable=False)
    avatar = Column(String(10), default="")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    # Student-specific
    grade = Column(String(20), nullable=True)
    class_name = Column(String(50), nullable=True)
    
    # Relationships
    drift_scores = relationship("DriftScore", back_populates="student", foreign_keys="DriftScore.student_id")
    test_attempts = relationship("TestAttempt", back_populates="student")
    doubts = relationship("Doubt", back_populates="student")


class ClassRoom(Base):
    __tablename__ = "classrooms"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    subject = Column(String(100), nullable=False)
    teacher_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    teacher = relationship("User", foreign_keys=[teacher_id])
    tests = relationship("Test", back_populates="classroom")


class Test(Base):
    __tablename__ = "tests"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    classroom_id = Column(Integer, ForeignKey("classrooms.id"), nullable=True)
    teacher_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    duration_minutes = Column(Integer, default=45)
    total_questions = Column(Integer, default=0)
    status = Column(String(20), default="draft")  # draft, active, completed
    scheduled_date = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    classroom = relationship("ClassRoom", back_populates="tests")
    teacher = relationship("User", foreign_keys=[teacher_id])
    questions = relationship("Question", back_populates="test", cascade="all, delete-orphan")
    attempts = relationship("TestAttempt", back_populates="test")


class Question(Base):
    __tablename__ = "questions"
    id = Column(Integer, primary_key=True, index=True)
    test_id = Column(Integer, ForeignKey("tests.id"), nullable=False)
    question_text = Column(Text, nullable=False)
    question_type = Column(String(20), default="mcq")  # mcq, descriptive, coding
    options = Column(Text, nullable=True)  # JSON string for MCQ options
    correct_answer = Column(Text, nullable=True)
    points = Column(Integer, default=1)
    order_num = Column(Integer, default=0)
    
    test = relationship("Test", back_populates="questions")


class TestAttempt(Base):
    __tablename__ = "test_attempts"
    id = Column(Integer, primary_key=True, index=True)
    test_id = Column(Integer, ForeignKey("tests.id"), nullable=False)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    score = Column(Float, nullable=True)
    total_time_seconds = Column(Integer, nullable=True)
    started_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    completed_at = Column(DateTime, nullable=True)
    answers = Column(Text, nullable=True)  # JSON string
    
    test = relationship("Test", back_populates="attempts")
    student = relationship("User", back_populates="test_attempts")


class DriftScore(Base):
    __tablename__ = "drift_scores"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    score = Column(Float, nullable=False)
    accuracy_trend = Column(Float, default=0.0)
    response_time = Column(Float, default=0.0)
    retry_rate = Column(Float, default=0.0)
    topic_switching = Column(Float, default=0.0)
    hint_usage = Column(Float, default=0.0)
    session_duration = Column(Float, default=0.0)
    topic = Column(String(100), nullable=True)
    calculated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    student = relationship("User", back_populates="drift_scores", foreign_keys=[student_id])


class Doubt(Base):
    __tablename__ = "doubts"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    question = Column(Text, nullable=False)
    topic = Column(String(100), nullable=True)
    answer = Column(Text, nullable=True)
    is_answered = Column(Boolean, default=False)
    ask_count = Column(Integer, default=1)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    answered_at = Column(DateTime, nullable=True)
    
    student = relationship("User", back_populates="doubts")


class Intervention(Base):
    __tablename__ = "interventions"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    teacher_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    drift_score_id = Column(Integer, ForeignKey("drift_scores.id"), nullable=True)
    recommendation = Column(Text, nullable=True)
    status = Column(String(20), default="pending")  # pending, in_progress, completed
    improvement_before = Column(Float, nullable=True)
    improvement_after = Column(Float, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    student = relationship("User", foreign_keys=[student_id])
    teacher = relationship("User", foreign_keys=[teacher_id])
