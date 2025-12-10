// Utility: create modal
function showModal(html) {
    document.getElementById("modalContainer").innerHTML = `
        <div class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div class="bg-white p-6 rounded-xl shadow-xl w-96 animate-fadeIn">
                ${html}
            </div>
        </div>
    `;
}

// Close modal
function closeModal() {
    document.getElementById("modalContainer").innerHTML = "";
}

// --------------------- Add Product Modal --------------------
function openAddModal() {
    showModal(`
        <h2 class="text-xl font-semibold mb-3">Add Product</h2>
        <input id="pid" class="input" placeholder="Product ID">
        <input id="pname" class="input" placeholder="Name">
        <input id="pprice" class="input" type="number" placeholder="Price">
        <input id="pqty" class="input" type="number" placeholder="Quantity">

        <button onclick="addProduct()" class="btn-primary w-full mt-4">Add</button>
        <button onclick="closeModal()" class="btn-secondary w-full mt-2">Cancel</button>
    `);
}

// --------------------- Sell Modal --------------------
function openSellModal() {
    showModal(`
        <h2 class="text-xl font-semibold mb-3">Sell Product</h2>
        <input id="sell_id" class="input" placeholder="Product ID">
        <input id="sell_qty" class="input" type="number" placeholder="Quantity">

        <button onclick="sellProduct()" class="btn-primary w-full mt-4">Sell</button>
        <button onclick="closeModal()" class="btn-secondary w-full mt-2">Cancel</button>
    `);
}

// --------------------- Restock Modal --------------------
function openRestockModal() {
    showModal(`
        <h2 class="text-xl font-semibold mb-3">Restock Product</h2>
        <input id="restock_id" class="input" placeholder="Product ID">
        <input id="restock_qty" class="input" type="number" placeholder="Quantity">

        <button onclick="restockProduct()" class="btn-primary w-full mt-4">Restock</button>
        <button onclick="closeModal()" class="btn-secondary w-full mt-2">Cancel</button>
    `);
}

// -------------------- API Calls -----------------------

async function addProduct() {
    const data = {
        id: pid.value,
        name: pname.value,
        price: pprice.value,
        quantity: pqty.value
    };

    let res = await fetch("/api/products", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });

    let out = await res.json();
    alert(out.error || "Product Added Successfully");
    closeModal();
    loadInventory();
}

async function loadInventory() {
    let res = await fetch("/api/products");
    let items = await res.json();

    document.getElementById("totalProducts").innerText = items.length;

    let table = document.getElementById("inventoryTable");
    table.innerHTML = "";

    items.forEach(item => {
        table.innerHTML += `
            <tr class="hover:bg-gray-100">
                <td class="p-3">${item.id}</td>
                <td class="p-3">${item.name}</td>
                <td class="p-3">${item.price}</td>
                <td class="p-3">${item.quantity}</td>
            </tr>
        `;
    });
}

async function sellProduct() {
    const data = {
        id: sell_id.value,
        quantity: sell_qty.value
    };

    let res = await fetch("/api/sell", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });

    let out = await res.json();
    alert(out.error || "Sold Successfully");
    closeModal();
    loadInventory();
}

async function restockProduct() {
    const data = {
        id: restock_id.value,
        quantity: restock_qty.value
    };

    let res = await fetch("/api/restock", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });

    let out = await res.json();
    alert(out.error || "Restocked Successfully");
    closeModal();
    loadInventory();
}

async function loadReport() {
    let res = await fetch("/api/report");
    let r = await res.json();

    document.getElementById("itemsSold").innerText = r.total_items_sold;
    document.getElementById("revenue").innerText = r.total_revenue;
}

// -------------------- On Start ----------------------

loadInventory();
loadReport();
