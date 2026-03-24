from typing import Optional

# Lazy-load transformers pipeline only when needed
_summarizer = None


async def summarize(text: str, max_length: int = 200) -> str:
    global _summarizer
    if _summarizer is None:
        # delayed import to avoid startup cost
        from transformers import pipeline
        _summarizer = pipeline("summarization")

    # pipeline call is blocking; run in thread if large
    result = _summarizer(text, max_length=max_length, truncation=True)
    if isinstance(result, list) and result:
        return result[0].get("summary_text", "")
    return str(result)
