from starlette.applications import Starlette
from starlette.routing import Route
from starlette.responses import JSONResponse, FileResponse
from starlette.exceptions import HTTPException
from starlette.staticfiles import StaticFiles
import pathlib

BASE_DIR = pathlib.Path(__file__).parent.parent
FRONTEND_DIR = BASE_DIR / "frontend" / "dist"

async def api_root(request):
    return JSONResponse({"status": "Portal API is live!"})

async def homepage(request):
    index_file = FRONTEND_DIR / "index.html"
    if not index_file.exists():
        return JSONResponse({
            "error": "Frontend not built. Run 'npm run build' in /frontend"
        }, status_code=500)
    return FileResponse(index_file)

routes = [
    Route("/api/", api_root),
    Route("/", homepage),
]

app = Starlette(routes=routes)

# Serve static assets (JS/CSS)
assets_dir = FRONTEND_DIR / "assets"
if assets_dir.exists():
    app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

# Fallback for SPA routing
@app.exception_handler(404)
async def spa_fallback(request, exc):
    index_file = FRONTEND_DIR / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    return JSONResponse({"error": "Not found"}, status_code=404)