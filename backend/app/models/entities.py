from datetime import datetime
from sqlalchemy import Boolean, DateTime, ForeignKey, Index, Integer, JSON, String, Text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
class Base(DeclarativeBase): pass
class Timestamped:
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
class User(Timestamped, Base):
    __tablename__="users"; id: Mapped[int]=mapped_column(primary_key=True); email: Mapped[str]=mapped_column(String(320),unique=True,index=True); password_hash: Mapped[str]=mapped_column(String(255)); display_name: Mapped[str]=mapped_column(String(100)); is_active: Mapped[bool]=mapped_column(Boolean,default=True)
class Conversation(Timestamped, Base):
    __tablename__="conversations"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); title: Mapped[str]=mapped_column(String(200),default="New conversation")
class Message(Timestamped, Base):
    __tablename__="messages"; id: Mapped[int]=mapped_column(primary_key=True); conversation_id: Mapped[int]=mapped_column(ForeignKey("conversations.id"),index=True); role: Mapped[str]=mapped_column(String(20)); content: Mapped[str]=mapped_column(Text)
class Note(Timestamped, Base):
    __tablename__="notes"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); title: Mapped[str]=mapped_column(String(200)); content: Mapped[str]=mapped_column(Text); tags: Mapped[list]=mapped_column(JSON,default=list)
class Reminder(Timestamped, Base):
    __tablename__="reminders"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); text: Mapped[str]=mapped_column(Text); due_at: Mapped[datetime]=mapped_column(DateTime,index=True); recurrence: Mapped[str|None]=mapped_column(String(100),nullable=True); completed: Mapped[bool]=mapped_column(Boolean,default=False)
class Memory(Timestamped, Base):
    __tablename__="memories"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); content: Mapped[str]=mapped_column(Text); category: Mapped[str]=mapped_column(String(50),default="fact"); importance: Mapped[int]=mapped_column(Integer,default=5)
class Event(Timestamped, Base):
    __tablename__="events"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); title: Mapped[str]=mapped_column(String(200)); starts_at: Mapped[datetime]=mapped_column(DateTime,index=True); ends_at: Mapped[datetime]=mapped_column(DateTime); provider: Mapped[str]=mapped_column(String(40),default="local")
class Plugin(Timestamped, Base):
    __tablename__="plugins"; id: Mapped[int]=mapped_column(primary_key=True); name: Mapped[str]=mapped_column(String(100),unique=True); enabled: Mapped[bool]=mapped_column(Boolean,default=False); manifest: Mapped[dict]=mapped_column(JSON,default=dict)
class AssistantLog(Timestamped, Base):
    __tablename__="assistant_logs"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int|None]=mapped_column(ForeignKey("users.id"),nullable=True,index=True); level: Mapped[str]=mapped_column(String(16)); event: Mapped[str]=mapped_column(String(100)); detail: Mapped[dict]=mapped_column(JSON,default=dict)
class Preference(Timestamped, Base):
    __tablename__="preferences"; id: Mapped[int]=mapped_column(primary_key=True); user_id: Mapped[int]=mapped_column(ForeignKey("users.id"),index=True); key: Mapped[str]=mapped_column(String(100)); value: Mapped[object]=mapped_column(JSON)
Index("ix_preferences_user_key", Preference.user_id, Preference.key, unique=True)
