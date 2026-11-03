import httpx
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import get_settings
from app.models import Conversation, Message, Memory, User
class AssistantService:
 def __init__(self,session:AsyncSession): self.session=session
 async def respond(self,user:User,text:str,conversation_id:int|None):
  if not conversation_id:
   c=Conversation(user_id=user.id,title=text[:80]); self.session.add(c); await self.session.flush(); conversation_id=c.id
  history=(await self.session.execute(select(Message).where(Message.conversation_id==conversation_id).order_by(Message.created_at.desc()).limit(12))).scalars().all()
  self.session.add(Message(conversation_id=conversation_id,role="user",content=text))
  memories=(await self.session.execute(select(Memory).where(Memory.user_id==user.id,Memory.content.ilike(f"%{text.split()[0]}%"))).scalars().all())
  answer=await self._generate(text,list(reversed(history)),memories)
  self.session.add(Message(conversation_id=conversation_id,role="assistant",content=answer)); await self.session.commit()
  return {"conversation_id":conversation_id,"reply":answer}
 async def _generate(self,text,history,memories):
  s=get_settings()
  if s.openai_api_key:
   payload={"model":"gpt-4o-mini","messages":[{"role":"system","content":"You are Aegis, a precise, safe desktop assistant."}]+[{"role":m.role,"content":m.content} for m in history]+[{"role":"user","content":text}]}
   async with httpx.AsyncClient(timeout=30) as client:
    r=await client.post("https://api.openai.com/v1/chat/completions",headers={"Authorization":f"Bearer {s.openai_api_key}"},json=payload); r.raise_for_status(); return r.json()["choices"][0]["message"]["content"]
  context=" ".join(m.content for m in memories[:3])
  return f"I heard: {text}. Configure OPENAI_API_KEY or Ollama for generative responses." + (f" Relevant memory: {context}" if context else "")
