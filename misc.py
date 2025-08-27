from collections import defaultdict
from difflib import SequenceMatcher

import httpx
from pydantic import BaseModel
import typing as t


# Types
JSON = dict[str, t.Any]


class Post(BaseModel):
    userId: int
    id: int
    title: str
    body: str


UserPosts = dict[int, list[Post]]


# Helpers
async def fetch_posts():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://jsonplaceholder.typicode.com/posts")
        response.raise_for_status()
        return t.cast(list[Post], response.json())


def group_by_user(posts: list[Post]) -> UserPosts:
    user_posts = defaultdict(list)
    for post in posts:
        user_posts[post["userId"]].append(post)
    return user_posts


# Anomalies
def short_titles(posts: list[Post], length: int = 15) -> list[Post]:
    return [post for post in posts if len(post["title"]) < length]


def duplicate_user_titles(user_posts: UserPosts) -> list[Post]:
    duplicates = []
    for _, plist in user_posts.items():
        seen = set()
        for p in plist:
            title = p["title"]
            if title in seen:
                duplicates.append(p)
            seen.add(title)
    return duplicates


def similar_titles(user_posts: UserPosts, threshold: float = 0.5):
    anomalies = []
    for uid, posts in user_posts.items():
        similar_count = 0
        for i in range(len(posts)):
            for j in range(i + 1, len(posts)):
                ratio = SequenceMatcher(
                    None, posts[i]["title"], posts[j]["title"]
                ).ratio()
                if ratio >= threshold:
                    similar_count += 1
        if similar_count > 5:
            anomalies.append({"userId": uid, "similar_pairs": similar_count})
    return anomalies
