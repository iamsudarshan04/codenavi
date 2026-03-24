"""
Quick smoke test for the CodeNavi FastAPI backend.
Run: python test_api.py
"""
import asyncio
import datetime
import json

import httpx

BASE = "http://localhost:8000"


async def test():
    async with httpx.AsyncClient(timeout=15) as c:

        # 1. Health check
        print("--- 1. Health Check ---")
        r = await c.get(f"{BASE}/")
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 2. /health alias
        print("--- 2. /health alias ---")
        r = await c.get(f"{BASE}/health")
        print(f"  HTTP {r.status_code}  {r.json()}\n")

        # 3. Parse URL - valid
        print("--- 3. Parse URL (valid) ---")
        r = await c.get(
            f"{BASE}/api/v1/parse-url",
            params={"repo_url": "https://github.com/tiangolo/fastapi"},
        )
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 4. Parse URL - valid with .git suffix
        print("--- 4. Parse URL (.git suffix) ---")
        r = await c.get(
            f"{BASE}/api/v1/parse-url",
            params={"repo_url": "https://github.com/encode/httpx.git"},
        )
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 5. Parse URL - invalid → expect 422
        print("--- 5. Parse URL (invalid URL) → expect 422 ---")
        r = await c.get(
            f"{BASE}/api/v1/parse-url",
            params={"repo_url": "BAD_URL"},
        )
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 6. Analyze - invalid URL → expect 422
        print("--- 6. Analyze (invalid URL) → expect 422 ---")
        r = await c.get(
            f"{BASE}/api/v1/analyze",
            params={"repo_url": "not-a-github-url"},
        )
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 7. Analyze - non-existent repo → expect 404
        print("--- 7. Analyze (non-existent repo) → expect 404 ---")
        r = await c.get(
            f"{BASE}/api/v1/analyze",
            params={"repo_url": "https://github.com/nonexistent-owner-xyz/nonexistent-repo-abc"},
        )
        print(f"  HTTP {r.status_code}")
        print(f"  {json.dumps(r.json(), indent=4)}\n")

        # 8. GitHub raw rate limit
        print("--- 8. GitHub API Rate Limit ---")
        r = await c.get("https://api.github.com/rate_limit")
        rl = r.json()["rate"]
        reset_dt = datetime.datetime.fromtimestamp(rl["reset"])
        print(f"  remaining : {rl['remaining']} / {rl['limit']}")
        print(f"  resets at : {reset_dt.strftime('%H:%M:%S')} local time")
        if rl["remaining"] == 0:
            print("  ⚠️  Rate limit exhausted — /analyze will return 429 until reset.")
            print("     Add GITHUB_TOKEN=<token> to a .env file to get 5000 req/hr.")
        else:
            print(f"\n--- 9. Analyze (real repo: encode/httpx, {rl['remaining']} calls left) ---")
            r = await c.get(
                f"{BASE}/api/v1/analyze",
                params={"repo_url": "https://github.com/encode/httpx"},
            )
            data = r.json()
            print(f"  HTTP {r.status_code}")
            if r.status_code == 200:
                print(f"  owner            : {data.get('owner')}")
                print(f"  repo_name        : {data.get('repo_name')}")
                print(f"  description      : {data.get('description')}")
                print(f"  stars            : {data.get('stars')}")
                print(f"  forks            : {data.get('forks')}")
                print(f"  open_issues      : {data.get('open_issues')}")
                print(f"  primary language : {data.get('language')}")
                print(f"  languages        : {list(data.get('languages', {}).keys())}")
                print(f"  contributors     : {len(data.get('contributors', []))} returned")
                print(f"  readme length    : {len(data.get('readme_content') or '')} chars")
                print(f"  code_files count : {len(data.get('code_files', []))}")
                for f in data.get("code_files", []):
                    print(f"    - {f['path']}  ({f['size_bytes']} bytes)")
            else:
                print(f"  {data}")


if __name__ == "__main__":
    asyncio.run(test())
