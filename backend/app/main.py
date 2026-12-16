from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, SessionLocal, engine, get_db
from app.models import Product
from app.schemas import ProductCreate, ProductRead
from app.seed import seed_products


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_products(db)
    yield


app = FastAPI(title=settings.app_name, version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/products", response_model=list[ProductRead], tags=["products"])
def list_products(
    gender: str | None = Query(default=None, pattern="^(women|men|unisex)$"),
    category: str | None = None,
    search: str | None = Query(default=None, max_length=120),
    db: Session = Depends(get_db),
) -> list[Product]:
    statement = select(Product).where(Product.is_active.is_(True))
    if gender:
        statement = statement.where(Product.gender.in_([gender, "unisex"]))
    if category:
        statement = statement.where(Product.category.ilike(category))
    if search:
        term = f"%{search.strip()}%"
        statement = statement.where(Product.name.ilike(term) | Product.category.ilike(term) | Product.color.ilike(term))
    return list(db.scalars(statement.order_by(Product.id)).all())


@app.get("/api/products/{product_id}", response_model=ProductRead, tags=["products"])
def get_product(product_id: int, db: Session = Depends(get_db)) -> Product:
    product = db.get(Product, product_id)
    if product is None or not product.is_active:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return product


@app.post("/api/products", response_model=ProductRead, status_code=status.HTTP_201_CREATED, tags=["products"])
def create_product(payload: ProductCreate, db: Session = Depends(get_db)) -> Product:
    product = Product(**payload.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product
