import os
from dotenv import load_dotenv

load_dotenv()

# Optional GitHub token to raise API rate limit from 60 → 5000 req/hr
GITHUB_TOKEN: str | None = os.getenv("GITHUB_TOKEN") or None

GITHUB_API_BASE = "https://api.github.com"

# Binary file extensions we skip when fetching code files
BINARY_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".gif", ".bmp", ".svg", ".ico", ".webp",
    ".pdf", ".zip", ".tar", ".gz", ".rar", ".7z",
    ".exe", ".dll", ".so", ".dylib", ".bin", ".pyc", ".pyo",
    ".woff", ".woff2", ".ttf", ".eot", ".otf",
    ".mp3", ".mp4", ".avi", ".mov", ".wav", ".flac",
    ".db", ".sqlite", ".sqlite3",
    ".lock",  # package-lock / yarn.lock are text but enormous — skip
}

# Max size (bytes) for a single file fetched via contents API
MAX_FILE_SIZE_BYTES = 100_000  # 100 KB

# Top-N code files to return
TOP_CODE_FILES = 10
