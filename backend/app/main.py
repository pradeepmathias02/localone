import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import assistant, auth, resources
from app.core.config import get_settings
from app.db.session import engine
from app.models import Base
logging.basicConfig(level=logging.INFO,format="%(asctime)s %(levelname)s %(name)s %(message)s")
@asynccontextmanager
async def lifespan(app):
 async with engine.begin() as connection: await connection.run_sync(Base.metadata.create_all)
 yield
 await engine.dispose()
s=get_settings(); app=FastAPI(title=s.app_name,version="1.0.0",lifespan=lifespan)
app.add_middleware(CORSMiddleware,allow_origins=s.cors_origins.split(","),allow_credentials=True,allow_methods=["*"],allow_headers=["*"])
app.include_router(auth.router,prefix="/api/v1");app.include_router(assistant.router,prefix="/api/v1");app.include_router(resources.router,prefix="/api/v1")
@app.get("/health",tags=["system"])
async def health(): return {"status":"ok","service":s.app_name,"environment":s.environment}
