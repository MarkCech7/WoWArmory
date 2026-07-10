from fastapi import APIRouter, HTTPException
from db import get_web_connection

router = APIRouter()

def load_web_articles():
    conn = get_web_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("SELECT * FROM web_article")
            return cursor.fetchall()
    finally:
        conn.close()

@router.get("/news/")
def get_articles():
    data = load_web_articles()

    if not data:
        raise HTTPException(status_code=404, detail="Articles not found")
    
    return data