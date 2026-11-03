from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.security import current_user
from app.db.session import get_session
from app.models import Event, Memory, Note, Reminder, User
from app.schemas.contracts import EventInput, MemoryInput, NoteInput, ReminderInput
router=APIRouter(tags=["personal-data"])
def dump(row): return {c.name:getattr(row,c.name) for c in row.__table__.columns}
async def owned(session,model,item_id,user_id):
 row=(await session.execute(select(model).where(model.id==item_id,model.user_id==user_id))).scalar_one_or_none()
 if not row: raise HTTPException(404,"Resource not found")
 return row
@router.get("/notes")
async def notes(user:User=Depends(current_user),session:AsyncSession=Depends(get_session)): return [dump(x) for x in (await session.execute(select(Note).where(Note.user_id==user.id).order_by(Note.updated_at.desc()))).scalars()]
@router.post("/notes",status_code=201)
async def create_note(body:NoteInput,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)):
 x=Note(user_id=user.id,**body.model_dump());session.add(x);await session.commit();await session.refresh(x);return dump(x)
@router.delete("/notes/{item_id}",status_code=204)
async def delete_note(item_id:int,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)): session.delete(await owned(session,Note,item_id,user.id));await session.commit()
@router.get("/memories")
async def memories(q:str="",user:User=Depends(current_user),session:AsyncSession=Depends(get_session)):
 stmt=select(Memory).where(Memory.user_id==user.id)
 if q: stmt=stmt.where(Memory.content.ilike(f"%{q}%"))
 return [dump(x) for x in (await session.execute(stmt.order_by(Memory.importance.desc()))).scalars()]
@router.post("/memories",status_code=201)
async def create_memory(body:MemoryInput,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)):
 x=Memory(user_id=user.id,**body.model_dump());session.add(x);await session.commit();await session.refresh(x);return dump(x)
@router.get("/reminders")
async def reminders(user:User=Depends(current_user),session:AsyncSession=Depends(get_session)): return [dump(x) for x in (await session.execute(select(Reminder).where(Reminder.user_id==user.id))).scalars()]
@router.post("/reminders",status_code=201)
async def create_reminder(body:ReminderInput,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)):
 x=Reminder(user_id=user.id,**body.model_dump());session.add(x);await session.commit();await session.refresh(x);return dump(x)
@router.get("/events")
async def events(user:User=Depends(current_user),session:AsyncSession=Depends(get_session)): return [dump(x) for x in (await session.execute(select(Event).where(Event.user_id==user.id))).scalars()]
@router.post("/events",status_code=201)
async def create_event(body:EventInput,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)):
 if body.ends_at<=body.starts_at: raise HTTPException(422,"ends_at must be after starts_at")
 x=Event(user_id=user.id,**body.model_dump());session.add(x);await session.commit();await session.refresh(x);return dump(x)
