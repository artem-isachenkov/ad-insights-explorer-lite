from collections import Counter, defaultdict
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from misc import (
    duplicate_user_titles,
    fetch_posts,
    group_by_user,
    short_titles,
    similar_titles,
)

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/posts")
async def get_posts():
    return await fetch_posts()


@app.get("/anomalies")
async def get_anomalies(threshold: float = 0.5):
    posts = await fetch_posts()
    user_posts = group_by_user(posts)
    return {
        "short_titles": short_titles(posts),
        "duplicate_titles": duplicate_user_titles(user_posts),
        "suspicious_users": similar_titles(user_posts, threshold),
    }


@app.get("/summary")
async def get_summary():
    posts = await fetch_posts()
    user_word_sets = defaultdict(set)
    all_words = []

    for post in posts:
        words = post["title"].lower().split()
        user_word_sets[post["userId"]].update(words)
        all_words.extend(words)

    user_unique_counts = [(uid, len(words)) for uid, words in user_word_sets.items()]

    return {
        "top_users_by_unique_words": sorted(
            user_unique_counts, key=lambda x: x[1], reverse=True
        )[:3],
        "most_common_words": Counter(all_words).most_common(10),
    }
