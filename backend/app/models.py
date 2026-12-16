from sqlalchemy import Boolean, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(160), nullable=False, index=True)
    category: Mapped[str] = mapped_column(String(80), nullable=False, index=True)
    gender: Mapped[str] = mapped_column(String(20), nullable=False, index=True)
    price: Mapped[int] = mapped_column(Integer, nullable=False)
    color: Mapped[str] = mapped_column(String(80), nullable=False)
    badge: Mapped[str] = mapped_column(String(40), default="", nullable=False)
    image: Mapped[str] = mapped_column(Text, nullable=False)
    image_position: Mapped[str] = mapped_column(String(40), default="center", nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
