const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const products = [
  { id: 1, name: 'The Sculpted Blazer', category: 'Tailoring', gender: 'women', price: 248, color: 'Warm sand', badge: 'Bestseller', image: image('photo-1591369822096-ffd140ec948f'), imagePosition: 'center 28%' },
  { id: 2, name: 'Everyday Oxford Shirt', category: 'Shirts', gender: 'men', price: 118, color: 'Cloud white', badge: 'New', image: image('photo-1598033129183-c4f50c736f10'), imagePosition: 'center 35%' },
  { id: 3, name: 'The Sunday Knit', category: 'Knitwear', gender: 'women', price: 168, color: 'Oatmeal', badge: '', image: image('photo-1618932260643-eee4a2f652a6'), imagePosition: 'center 30%' },
  { id: 4, name: 'Relaxed Wool Trouser', category: 'Trousers', gender: 'men', price: 198, color: 'Charcoal', badge: '', image: image('photo-1515886657613-9f3515b0c78f'), imagePosition: 'center 36%' },
  { id: 5, name: 'The Weekender Coat', category: 'Outerwear', gender: 'women', price: 328, color: 'Espresso', badge: 'Just in', image: image('photo-1539109136881-3be0616acf4b'), imagePosition: 'center 30%' },
  { id: 6, name: 'Studio Leather Loafer', category: 'Shoes', gender: 'men', price: 220, color: 'Deep brown', badge: '', image: image('photo-1614252369475-531eba835eb1'), imagePosition: 'center 55%' },
  { id: 7, name: 'Linen Column Dress', category: 'Dresses', gender: 'women', price: 218, color: 'Natural linen', badge: 'Limited', image: image('photo-1496747611176-843222e1e57c'), imagePosition: 'center 35%' },
  { id: 8, name: 'Merino Crewneck', category: 'Knitwear', gender: 'men', price: 158, color: 'Moss', badge: '', image: image('photo-1618354691373-d851c5c3a990'), imagePosition: 'center 35%' },
]
