import os, subprocess, webbrowser
from urllib.parse import quote_plus
class AutomationService:
 SAFE_ACTIONS={"open_url","web_search","launch"}
 def execute(self, action:str,target:str,args:dict):
  if action not in self.SAFE_ACTIONS: raise ValueError("Action is not permitted by the automation policy")
  if action=="open_url":
   if not target.startswith(("https://","http://")): raise ValueError("Only HTTP(S) URLs are allowed")
   webbrowser.open(target); return {"status":"opened","target":target}
  if action=="web_search": webbrowser.open("https://www.google.com/search?q="+quote_plus(target)); return {"status":"searched","target":target}
  if action=="launch":
   allowed=os.getenv("AEGIS_ALLOWED_APPS","").split(",")
   if target not in allowed: raise ValueError("Application is not allowlisted")
   subprocess.Popen([target], shell=False); return {"status":"launched","target":target}
