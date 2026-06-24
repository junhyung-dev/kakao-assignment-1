from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

import os
from dotenv import load_dotenv

load_dotenv(".env.local")

# DB 설정
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todos.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# DB 모델 (테이블 구조 정의)
class Todo(Base):
    __tablename__ = "todos"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable = False)
    isCompleted = Column(Boolean, default = False)
    date = Column(String, nullable=False)
    importance = Column(String, default = "normal") # 중요도 용

    

# Pydantic 스키마 (요청/응답 데이터 구조 정의)
class TodoCreate(BaseModel):
    text: str
    date: str
    importance: str = "normal"

class TodoUpdate(BaseModel):
    text: str
    isCompleted: bool
    date: str
    importance: str

# API 응답용 스키마
class TodoResponse(BaseModel):
    id: int
    text: str
    isCompleted: bool
    date: str
    importance: str = "normal"

    class Config:
        from_attributes = True

# 테이블 생성
Base.metadata.create_all(bind=engine)

# FastAPI 앱 생성
app = FastAPI(title="Todo API")

# 환경 변수에서 CORS origin 가져오기
cors_origins_str = os.getenv("CORS_ORIGINS", "")
origins = cors_origins_str.split(",") if cors_origins_str else []

# FastAPI 앱 미들웨어 및 CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB 세션 의존성
def get_db():
    db = SessionLocal()
    try: 
        yield db
    finally:
        db.close()

# 엔드포인트 구현
# 1. todo 목록 불러오기
@app.get("/todos", response_model=list[TodoResponse])
def get_todos(db: Session = Depends(get_db)):
    return db.query(Todo).all()

# 2. 새 Todo 
@app.post("/todos", response_model=TodoResponse)
def create_todo(todo: TodoCreate, db:Session = Depends(get_db)):
    new_todo = Todo(
        text =  todo.text,
        isCompleted = False,
        date=todo.date,
        importance=todo.importance,
    )

    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)


    return new_todo


# 3. Todo 업데이트(수정) 하기
@app.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: int,  todo: TodoUpdate, db: Session = Depends(get_db)):
    # db에서 해당 id의 todo를 불러옴
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()

    if db_todo is None:
        raise HTTPException(status_code=404, detail= "해당 Todo가 없습니다.")

    db_todo.text = todo.text
    db_todo.isCompleted = todo.isCompleted
    db_todo.date = todo.date
    db_todo.importance = todo.importance

    db.commit()
    db.refresh(db_todo)

    return db_todo

# 4. Todo 토글 처리 -> isCompleted
@app.patch("/todos/{todo_id}/toggle", response_model=TodoResponse)
def toggle_todo(todo_id: int, db: Session = Depends(get_db)):
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()

    if db_todo is None:
        raise HTTPException(status_code=404, detail= "해당 Todo가 없습니다.")

    db_todo.isCompleted = not db_todo.isCompleted

    db.commit()
    db.refresh(db_todo)

    return db_todo


# 5. Todo 삭제
@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()

    if db_todo is None:
        raise HTTPException(status_code=404, detail= "해당 Todo가 없습니다.")

    db.delete(db_todo)
    db.commit()

    return {"message": "Todo deleted"}