from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import ClassRoom
from app.schemas import ClassRoomCreate, ClassRoomOut
from app.core.security import require_role

router = APIRouter(prefix="/api/classes", tags=["Classes"])

@router.get("/", response_model=List[ClassRoomOut])
def list_classes(db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin", "teacher"))):
    return db.query(ClassRoom).all()

@router.post("/", response_model=ClassRoomOut, status_code=201)
def create_class(data: ClassRoomCreate, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin"))):
    classroom = ClassRoom(**data.model_dump())
    db.add(classroom)
    db.commit()
    db.refresh(classroom)
    return classroom

@router.delete("/{class_id}")
def delete_class(class_id: int, db: Session = Depends(get_db), current_user: dict = Depends(require_role("admin"))):
    cls = db.query(ClassRoom).filter(ClassRoom.id == class_id).first()
    if not cls:
        raise HTTPException(status_code=404, detail="Class not found")
    db.delete(cls)
    db.commit()
    return {"detail": "Class deleted"}
