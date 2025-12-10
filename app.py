from flask import Flask, jsonify, request, render_template
import inventory

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/products', methods=['GET'])
def list_products():
    return jsonify(inventory.view_inventory())

@app.route('/api/products', methods=['POST'])
def add_product():
    data = request.json
    product = inventory.add_product(
        data["id"], data["name"], data["price"], data["quantity"]
    )
    if product is None:
        return jsonify({"error": "Product ID already exists"}), 400
    return jsonify(product), 201

@app.route('/api/sell', methods=['POST'])
def sell():
    data = request.json
    result = inventory.sell_product(data["id"], data["quantity"])
    if result is None:
        return jsonify({"error": "Product not found"}), 404
    if result == "insufficient":
        return jsonify({"error": "Insufficient stock"}), 400
    return jsonify({"message": "Product sold successfully"})

@app.route('/api/restock', methods=['POST'])
def restock():
    data = request.json
    updated = inventory.restock_product(data["id"], data["quantity"])
    if updated is None:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(updated)

@app.route('/api/report', methods=['GET'])
def report():
    return jsonify(inventory.generate_sales_report())

if __name__ == '__main__':
    app.run(debug=True)
