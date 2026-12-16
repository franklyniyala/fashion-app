from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Product

SEED_PRODUCTS = [
    {"name": "The Sculpted Blazer", "category": "Tailoring", "gender": "women", "price": 248, "color": "Warm sand", "badge": "Bestseller", "image": "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85", "image_position": "center 28%"},
    {"name": "Everyday Oxford Shirt", "category": "Shirts", "gender": "men", "price": 118, "color": "Cloud white", "badge": "New", "image": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", "image_position": "center 35%"},
    {"name": "The Sunday Knit", "category": "Knitwear", "gender": "women", "price": 168, "color": "Oatmeal", "badge": "", "image": "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?auto=format&fit=crop&w=900&q=85", "image_position": "center 30%"},
    {"name": "Relaxed Wool Trouser", "category": "Trousers", "gender": "men", "price": 198, "color": "Charcoal", "badge": "", "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85", "image_position": "center 36%"},
    {"name": "The Weekender Coat", "category": "Outerwear", "gender": "women", "price": 328, "color": "Espresso", "badge": "Just in", "image": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85", "image_position": "center 30%"},
    {"name": "Studio Leather Loafer", "category": "Shoes", "gender": "men", "price": 220, "color": "Deep brown", "badge": "", "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=85", "image_position": "center 55%"},
    {"name": "Linen Column Dress", "category": "Dresses", "gender": "women", "price": 218, "color": "Natural linen", "badge": "Limited", "image": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85", "image_position": "center 35%"},
    {"name": "Merino Crewneck", "category": "Knitwear", "gender": "men", "price": 158, "color": "Moss", "badge": "", "image": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85", "image_position": "center 35%"},
]


def seed_products(db: Session) -> None:
    existing_names = set(db.scalars(select(Product.name)).all())
    new_products = [Product(**item) for item in SEED_PRODUCTS if item["name"] not in existing_names]
    if new_products:
        db.add_all(new_products)
        db.commit()
