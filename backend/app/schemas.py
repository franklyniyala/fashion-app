from pydantic import BaseModel, ConfigDict, Field


class ProductBase(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    category: str = Field(min_length=2, max_length=80)
    gender: str = Field(pattern="^(women|men|unisex)$")
    price: int = Field(gt=0)
    color: str = Field(min_length=2, max_length=80)
    badge: str = Field(default="", max_length=40)
    image: str
    image_position: str = "center"


class ProductCreate(ProductBase):
    pass


class ProductRead(ProductBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
