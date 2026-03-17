from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import User, ClassRoom, RoleEnum
from app.core.security import get_password_hash

def seed_db():
    db: Session = SessionLocal()
    
    # Check if admin exists
    admin = db.query(User).filter(User.email == "admin@edusense.ai").first()
    if not admin:
        print("Seeding database...")
        admin = User(
            email="admin@edusense.ai",
            name="Super Admin",
            hashed_password=get_password_hash("admin123"),
            role=RoleEnum.admin,
            avatar="SU"
        )
        db.add(admin)
        
        teacher = User(
            email="teacher@edusense.ai",
            name="Sarah Jenkins",
            hashed_password=get_password_hash("teacher123"),
            role=RoleEnum.teacher,
            avatar="SJ"
        )
        db.add(teacher)
        db.commit()
        db.refresh(teacher)
        
        student = User(
            email="student@edusense.ai",
            name="Alex Carter",
            hashed_password=get_password_hash("student123"),
            role=RoleEnum.student,
            avatar="AC",
            class_name="10A",
            grade="10th Grade"
        )
        db.add(student)
        
        cls = ClassRoom(
            name="10A",
            subject="Mathematics",
            teacher_id=teacher.id
        )
        db.add(cls)
        db.commit()
        print("Database seeded with default users (admin, teacher, student).")
    else:
        print("Database already seeded.")
    
    db.close()

if __name__ == "__main__":
    seed_db()
