from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, RoleEnum
from app.schemas import UserCreate, UserOut, UserUpdate
from app.core.security import get_password_hash, require_role

router = APIRouter(prefix="/api/users", tags=["Users"])

@router.get("/", response_model=List[UserOut])
def list_users(role: str = None, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher"))):
    query = db.query(User)
    if role:
        query = query.filter(User.role == role)
    return query.all()

@router.post("/", response_model=UserOut, status_code=201)
def create_user(user_data: UserCreate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin"))):
    if db.query(User).filter(User.email == user_data.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(
        email=user_data.email,
        name=user_data.name,
        hashed_password=get_password_hash(user_data.password),
        role=RoleEnum(user_data.role),
        avatar=user_data.name[:2].upper(),
        grade=user_data.grade,
        class_name=user_data.class_name,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@router.get("/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher"))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.put("/{user_id}", response_model=UserOut)
def update_user(user_id: int, data: UserUpdate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin"))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        if key == "role":
            setattr(user, key, RoleEnum(value))
        else:
            setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user

@router.delete("/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin"))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(user)
    db.commit()
    return {"detail": "User deleted"}
