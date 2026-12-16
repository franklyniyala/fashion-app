# Atelier — modern wardrobe storefront

A responsive fashion storefront for women's and men's collections, built with React + Vite, FastAPI, SQLAlchemy, and PostgreSQL.

## What’s included

- Editorial storefront UI with responsive layout, women's/men's collections, product categories, search, price sorting, wishlist, and shopping-bag interactions.
- FastAPI catalog API with filtering, product detail, and product creation endpoints.
- PostgreSQL persistence through SQLAlchemy; the API creates its schema and seeds the starter catalog on first run.
- PostgreSQL persistence configured through environment variables.
- The frontend includes sample catalog data and remains browseable if the API is not running.

## Run services locally

Start PostgreSQL separately and ensure the database and user in `DATABASE_URL` exist. Then start the API:

```sh
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export DATABASE_URL='postgresql+psycopg://atelier:atelier-local@localhost:5432/atelier'
uvicorn app.main:app --reload --port 8000
```

In another terminal:

```sh
cd frontend
npm install
npm run dev
```

The Vite server runs at `http://localhost:5173`. Configure `FRONTEND_ORIGINS` as a comma-separated list when serving the frontend from another origin.

## API

- `GET /health` — health check
- `GET /api/products?gender=women&category=Knitwear&search=linen` — browse and filter the catalog
- `GET /api/products/{product_id}` — fetch a product
- `POST /api/products` — add a product (JSON fields: `name`, `category`, `gender`, `price`, `color`, `badge`, `image`, `image_position`)

Accepted gender values are `women`, `men`, and `unisex`. API documentation is available at `/docs`.

## Notes

The product images are served from Unsplash URLs. The local sample catalog is a UI fallback; catalog changes made through the API are stored in PostgreSQL. Wishlist and bag interactions are currently frontend-only demo behavior, ready to be connected to customer accounts and checkout services.
