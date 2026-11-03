from datetime import datetime, timedelta, timezone
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from passlib.context import CryptContext
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import get_settings
from app.db.session import get_session
from app.models import User
pwd_context=CryptContext(schemes=["bcrypt"], deprecated="auto"); bearer=HTTPBearer()
def hash_password(password:str)->str: return pwd_context.hash(password)
def verify_password(password:str, hashed:str)->bool: return pwd_context.verify(password, hashed)
def create_token(user:User)->str:
 s=get_settings(); return jwt.encode({"sub":str(user.id),"exp":datetime.now(timezone.utc)+timedelta(minutes=s.access_token_minutes)},s.jwt_secret,algorithm=s.jwt_algorithm)
async def current_user(credentials:HTTPAuthorizationCredentials=Depends(bearer), session:AsyncSession=Depends(get_session))->User:
 try: user_id=int(jwt.decode(credentials.credentials,get_settings().jwt_secret,algorithms=[get_settings().jwt_algorithm])["sub"])
 except Exception: raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid or expired token")
 user=(await session.execute(select(User).where(User.id==user_id))).scalar_one_or_none()
 if not user or not user.is_active: raise HTTPException(status_code=401,detail="Inactive account")
 return user
