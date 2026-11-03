from datetime import datetime
from pydantic import BaseModel, EmailStr, Field
class RegisterRequest(BaseModel): email: EmailStr; password: str = Field(min_length=12); display_name: str = Field(min_length=1,max_length=100)
class LoginRequest(BaseModel): email: EmailStr; password: str
class TokenResponse(BaseModel): access_token: str; token_type: str = "bearer"
class AssistantRequest(BaseModel): message: str = Field(min_length=1,max_length=8000); conversation_id: int | None = None
class NoteInput(BaseModel): title: str = Field(min_length=1,max_length=200); content: str; tags: list[str] = []
class ReminderInput(BaseModel): text: str = Field(min_length=1); due_at: datetime; recurrence: str | None = None
class MemoryInput(BaseModel): content: str = Field(min_length=1); category: str = "fact"; importance: int = Field(default=5,ge=1,le=10)
class EventInput(BaseModel): title: str; starts_at: datetime; ends_at: datetime
class AutomationRequest(BaseModel): action: str; target: str = ""; arguments: dict = {}
