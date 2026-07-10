from datetime import datetime, timedelta
import random

from db import get_characters_connection


conn = get_characters_connection()
try:
    with conn.cursor() as cursor:
        brackets = [
            {"slot": 0, "games": 223, "wins": 197, "current_rating": 2719, "best": 2759, "start_rating": 0},
            {"slot": 1, "games": 256, "wins": 224, "current_rating": 2814, "best": 2818, "start_rating": 0},
            {"slot": 2, "games": 80,  "wins": 74,  "current_rating": 2701, "best": 2701, "start_rating": 0},
        ]

        start = datetime(2026, 3, 4, 12, 0, 0)
        end   = datetime(2026, 6, 20, 23, 0, 0)
        interval = timedelta(hours=12)

        for bracket in brackets:
            timestamps = []
            t = start
            while t <= end:
                timestamps.append(t)
                t += interval

            total_points = len(timestamps)
            target = bracket["current_rating"]
            best   = bracket["best"]
            games  = bracket["games"]

            # Štart rating — nižší ako target
            start_rating = max(1800, target - random.randint(400, 600))

            ratings = []
            current = bracket["start_rating"]

            for i, ts in enumerate(timestamps):
                progress = i / (total_points - 1)

                if i == 0:
                    current = 0
                elif i == total_points - 1:
                    current = target
                else:
                    # Rýchly rast na začiatku (placement), potom pomalší
                    if progress < 0.1:
                        current = int(target * progress * 6)
                    else:
                        trend = (target - current) / max(1, total_points - i)
                        noise = random.randint(-20, 25)
                        current = int(current + trend + noise)

                    current = min(current, best)
                    current = max(current, 0)

                ratings.append((ts, current))

            # Insert do DB
            for ts, rating in ratings:
                cursor.execute("""
                    INSERT INTO web.arena_rating_history
                    (guid, bracket, rating, rank, timestamp)
                    VALUES (%s, %s, %s, %s, %s)
                """, (1, bracket["slot"], rating, 0, ts))

        conn.commit()
        print("Synthetic history generated.")
finally:
    conn.close()