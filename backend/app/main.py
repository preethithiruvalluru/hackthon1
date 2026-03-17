from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database import engine, Base
from app.api import auth, users, classes, tests, doubts, analytics

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description=settings.DESCRIPTION,
)

# Set up CORS logic to allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(classes.router)
app.include_router(tests.router)
app.include_router(doubts.router)
app.include_router(analytics.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to the EduSense API",
        "docs_url": "/docs",
        "redoc_url": "/redoc"
    }
