import aiosqlite
from .config import settings


async def check_db_connection() -> bool:
    """Simple DB connectivity check using aiosqlite"""
    try:
        async with aiosqlite.connect(settings.database_dsn) as db:
            async with db.execute("SELECT 1") as cur:
                row = await cur.fetchone()
                return row is not None
    except Exception:
        return False
