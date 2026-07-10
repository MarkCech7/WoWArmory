import pymysql
import os
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

HOST = os.getenv("DB_HOST")
PORT = int(os.getenv("DB_PORT"))
USER = os.getenv("DB_USER")
PASSWORD = os.getenv("DB_PASSWORD")
    
def query_web_db(sql: str, params: tuple = (), raw: bool = False) -> str | list[dict]:
    try:
        conn = get_web_connection()
        with conn.cursor() as cursor:
            cursor.execute(sql, params)
            rows = cursor.fetchall()

            if not rows:
                return [] if raw else "No results found."

            if raw:
                return rows

            lines = [" | ".join(str(v) for v in rows[0].keys())]
            lines += [" | ".join(str(v) for v in row.values()) for row in rows[:20]]
            if len(rows) > 20:
                lines.append(f"... and {len(rows) - 20} more rows")
            return "\n".join(lines)

    except Exception as e:
        return [] if raw else f"DB Error: {str(e)}"

def get_auth_connection():
    return pymysql.connect(
        host=HOST,
        port=PORT,
        user=USER,
        password=PASSWORD,
        database=os.getenv("AUTH_DB"),
        cursorclass=pymysql.cursors.DictCursor
    )

def get_characters_connection():
    return pymysql.connect(
        host=HOST,
        port=PORT,
        user=USER,
        password=PASSWORD,
        database=os.getenv("CHARACTERS_DB"),
        cursorclass=pymysql.cursors.DictCursor
    )

def get_web_connection():
    return pymysql.connect(
        host=HOST,
        port=PORT,
        user=os.getenv("LLM_USER",),
        password=os.getenv("LLM_USER_PASSWORD"),
        database=os.getenv("WEB_DB"),
        cursorclass=pymysql.cursors.DictCursor
    )

def snapshot_arena_ratings():
    conn = get_characters_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("""
                SELECT guid, slot AS bracket, personalRating AS rating, 
                       DENSE_RANK() OVER (PARTITION BY slot ORDER BY personalRating DESC) AS rank
                FROM character_arena_stats
                WHERE personalRating > 0
            """)
            current = cursor.fetchall()

            for row in current:
                cursor.execute("""
                    SELECT rating FROM arena_rating_history
                    WHERE guid = %s AND bracket = %s
                    ORDER BY timestamp DESC
                    LIMIT 1
                """, (row["guid"], row["bracket"]))
                last = cursor.fetchone()

                if not last or last["rating"] != row["rating"]:
                    cursor.execute("""
                        INSERT INTO arena_rating_history 
                        (guid, bracket, rating, rank, timestamp)
                        VALUES (%s, %s, %s, %s, %s)
                    """, (row["guid"], row["bracket"], row["rating"], row["rank"], datetime.now()))

            conn.commit()
    finally:
        conn.close()