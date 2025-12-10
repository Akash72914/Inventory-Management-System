inventory = {}
sales = []

def add_product(product_id, name, price, quantity):
    if product_id in inventory:
        return None
    inventory[product_id] = {
        'name': name,
        'price': float(price),
        'quantity': int(quantity)
    }
    return inventory[product_id]

def view_inventory():
    items = []
    for pid, details in inventory.items():
        items.append({
            "id": pid,
            "name": details["name"],
            "price": details["price"],
            "quantity": details["quantity"]
        })
    return items

def sell_product(product_id, quantity_sold):
    if product_id not in inventory:
        return None
    quantity_sold = int(quantity_sold)

    if quantity_sold > inventory[product_id]['quantity']:
        return "insufficient"

    inventory[product_id]['quantity'] -= quantity_sold
    total_price = quantity_sold * inventory[product_id]['price']
    sales.append({
        'product_id': product_id,
        'quantity': quantity_sold,
        'total_price': total_price
    })
    return "ok"

def restock_product(product_id, quantity_added):
    if product_id not in inventory:
        return None
    inventory[product_id]['quantity'] += int(quantity_added)
    return inventory[product_id]

def generate_sales_report():
    total_items_sold = sum(s['quantity'] for s in sales)
    total_revenue = sum(s['total_price'] for s in sales)
    return {
        "total_items_sold": total_items_sold,
        "total_revenue": total_revenue
    }
