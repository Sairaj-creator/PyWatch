import os
from dotenv import load_dotenv

load_dotenv()

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "dbname": os.getenv("DB_NAME", "pywatch"),
    "user": os.getenv("DB_USER", "pywatch_user"),
    "password": os.getenv("DB_PASSWORD", "pywatch_pass"),
    "port": os.getenv("DB_PORT", "5432"),
}
