from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.security import create_token, hash_password, verify_password
from app.db.session import get_session
from app.models import User
from app.schemas.contracts import LoginRequest, RegisterRequest, TokenResponse
router=APIRouter(prefix="/auth",tags=["auth"])
@router.post("/register",response_model=TokenResponse,status_code=status.HTTP_201_CREATED)
async def register(body:RegisterRequest,session:AsyncSession=Depends(get_session)):
 if (await session.execute(select(User).where(User.email==body.email))).scalar_one_or_none(): raise HTTPException(409,"Email already registered")
 user=User(email=str(body.email),display_name=body.display_name,password_hash=hash_password(body.password)); session.add(user); await session.commit(); await session.refresh(user); return {"access_token":create_token(user)}
@router.post("/login",response_model=TokenResponse)
async def login(body:LoginRequest,session:AsyncSession=Depends(get_session)):
 user=(await session.execute(select(User).where(User.email==body.email))).scalar_one_or_none()
 if not user or not verify_password(body.password,user.password_hash): raise HTTPException(401,"Invalid email or password")
 return {"access_token":create_token(user)}
