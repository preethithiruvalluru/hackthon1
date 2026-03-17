from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# ──── Auth ────
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    name: str
    user_id: int


# ──── User ────
class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str
    role: str = "student"
    grade: Optional[str] = None
    class_name: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: str
    name: str
    role: str
    avatar: str
    is_active: bool
    grade: Optional[str] = None
    class_name: Optional[str] = None
    created_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[str] = None
    grade: Optional[str] = None
    class_name: Optional[str] = None
    is_active: Optional[bool] = None


# ──── ClassRoom ────
class ClassRoomCreate(BaseModel):
    name: str
    subject: str
    teacher_id: Optional[int] = None

class ClassRoomOut(BaseModel):
    id: int
    name: str
    subject: str
    teacher_id: Optional[int] = None
    created_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}


# ──── Test ────
class QuestionCreate(BaseModel):
    question_text: str
    question_type: str = "mcq"
    options: Optional[str] = None
    correct_answer: Optional[str] = None
    points: int = 1

class TestCreate(BaseModel):
    title: str
    description: Optional[str] = None
    classroom_id: Optional[int] = None
    duration_minutes: int = 45
    scheduled_date: Optional[datetime] = None
    questions: List[QuestionCreate] = []

class TestOut(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    classroom_id: Optional[int] = None
    teacher_id: int
    duration_minutes: int
    total_questions: int
    status: str
    scheduled_date: Optional[datetime] = None
    created_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}

class QuestionOut(BaseModel):
    id: int
    question_text: str
    question_type: str
    options: Optional[str] = None
    correct_answer: Optional[str] = None
    points: int
    
    model_config = {"from_attributes": True}


# ──── Test Attempt ────
class AttemptCreate(BaseModel):
    test_id: int
    answers: str  # JSON string
    total_time_seconds: Optional[int] = None

class AttemptOut(BaseModel):
    id: int
    test_id: int
    student_id: int
    score: Optional[float] = None
    total_time_seconds: Optional[int] = None
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}


# ──── Drift Score ────
class DriftScoreOut(BaseModel):
    id: int
    student_id: int
    score: float
    accuracy_trend: float
    response_time: float
    retry_rate: float
    topic_switching: float
    hint_usage: float
    session_duration: float
    topic: Optional[str] = None
    calculated_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}


# ──── Doubt ────
class DoubtCreate(BaseModel):
    question: str
    topic: Optional[str] = None

class DoubtOut(BaseModel):
    id: int
    student_id: int
    question: str
    topic: Optional[str] = None
    answer: Optional[str] = None
    is_answered: bool
    ask_count: int
    created_at: Optional[datetime] = None
    
    model_config = {"from_attributes": True}

class DoubtAnswer(BaseModel):
    answer: str


# ──── Chatbot ────
class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
    context: Optional[str] = None
