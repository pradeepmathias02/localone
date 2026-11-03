import asyncio
from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.security import current_user
from app.db.session import get_session
from app.models import User
from app.schemas.contracts import AssistantRequest, AutomationRequest
from app.services.assistant import AssistantService
from app.services.automation import AutomationService
router=APIRouter(tags=["assistant"])
@router.post("/assistant/chat")
async def chat(body:AssistantRequest,user:User=Depends(current_user),session:AsyncSession=Depends(get_session)): return await AssistantService(session).respond(user,body.message,body.conversation_id)
@router.post("/automation/execute")
async def automate(body:AutomationRequest,user:User=Depends(current_user)):
 return AutomationService().execute(body.action,body.target,body.arguments)
@router.websocket("/ws/assistant")
async def assistant_socket(ws:WebSocket):
 await ws.accept()
 try:
  while True:
   text=(await ws.receive_json()).get("message","")
   for token in ("Processing your request. " if text else "Please say that again. ").split(): await ws.send_json({"type":"token","value":token}); await asyncio.sleep(.03)
   await ws.send_json({"type":"complete"})
 except WebSocketDisconnect: return
